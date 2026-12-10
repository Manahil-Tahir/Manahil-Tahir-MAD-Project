
import { brand } from '../constants/theme';
import { getProduct, studentDiscount } from '../data/products';
import { getKit } from '../data/kits';

// ---------------- rules ----------------

export const BUNDLE_RULE = {
  minItems: 5,
  percent: 5,
};

export const DELIVERY = {
  charge: 250,
  freeAbove: 3000,
};

export const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery', description: 'Pay in cash when your order arrives.' },
  { id: 'bank-transfer', label: 'Online Bank Transfer', description: 'Transfer the order total through your bank or wallet and enter the transaction reference.' },
];

// ---------------- helpers ----------------

// Always return an array, even if cart data is missing or invalid.
function safeItems(items) {
  return Array.isArray(items) ? items : [];
}

// ---------------- formatting ----------------

// 1500 -> "Rs. 1,500"
export function formatPrice(amount) {
  const n = Math.round(Number(amount) || 0);

  return `${brand.currency} ${String(n).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ','
  )}`;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function formatDateTime(iso) {
  const d = new Date(iso);

  if (isNaN(d.getTime())) return '';

  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');

  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm}`;
}

// ---------------- cart items ----------------

// items = [{ productId, quantity }]
// One entry per product; duplicate products are not added.

export function addToCartItems(items, product, qty) {
  const cartItems = safeItems(items);

  if (!product || product.id == null) {
    return {
      items: cartItems,
      added: 0,
      capped: false,
      quantity: 0,
    };
  }

  const stock = Math.max(0, Number(product.stock) || 0);
  const requestedQty = Math.max(0, Math.floor(Number(qty) || 0));

  if (stock <= 0 || requestedQty <= 0) {
    const existing = cartItems.find(
      (i) => i && String(i.productId) === String(product.id)
    );

    return {
      items: cartItems,
      added: 0,
      capped: stock <= 0,
      quantity: existing ? Number(existing.quantity) || 0 : 0,
    };
  }

  const existing = cartItems.find(
    (i) => i && String(i.productId) === String(product.id)
  );

  const current = existing
    ? Math.max(0, Number(existing.quantity) || 0)
    : 0;

  const target = Math.min(current + requestedQty, stock);
  const added = Math.max(0, target - current);

  if (added <= 0) {
    return {
      items: cartItems,
      added: 0,
      capped: true,
      quantity: current,
    };
  }

  const next = existing
    ? cartItems.map((i) =>
        i && String(i.productId) === String(product.id)
          ? { ...i, quantity: target }
          : i
      )
    : [
        ...cartItems,
        {
          productId: product.id,
          quantity: target,
        },
      ];

  return {
    items: next,
    added,
    capped: current + requestedQty > stock,
    quantity: target,
  };
}

// ---------------- cart count ----------------

export function cartCount(items) {
  return safeItems(items).reduce((sum, item) => {
    if (!item) return sum;

    return sum + Math.max(0, Number(item.quantity) || 0);
  }, 0);
}

// ---------------- cart lines ----------------

// Joins cart items with product data and flags stock problems.
export function getCartLines(items) {
  const cartItems = safeItems(items);
  const lines = [];

  cartItems.forEach((item) => {
    if (!item || (item.productId == null && item.kitId == null && item.id == null)) return;

    const kit = item.kitId ? getKit(item.kitId) : null;
    const product = kit
      ? { id: `kit:${kit.id}`, name: kit.name, price: kit.price, stock: 20, imageId: kit.imageId, isKit: true, kitId: kit.id }
      : getProduct(item.productId ?? item.id);

    if (!product) return;

    const quantity = Math.max(
      0,
      Number(item.quantity) || 0
    );

    const available = Math.max(0, Number(product.stock) || 0);

    let issue = null;

    if (available <= 0) {
      issue = 'out-of-stock';
    } else if (quantity > available) {
      issue = 'low-stock';
    }

    lines.push({
      product,
      quantity,
      lineTotal: (Number(product.price) || 0) * quantity,
      issue,
      available,
    });
  });

  return lines;
}

// ---------------- stock validation ----------------

export function validateCartStock(items) {
  const cartItems = safeItems(items);
  const problems = [];

  getCartLines(cartItems).forEach((line) => {
    if (line.issue === 'out-of-stock') {
      problems.push({
        productId: line.product.id,
        name: line.product.name,
        message: `${line.product.name} is out of stock. Please remove it.`,
      });
    } else if (line.issue === 'low-stock') {
      problems.push({
        productId: line.product.id,
        name: line.product.name,
        message: `Only ${line.available} of ${line.product.name} available. Please reduce the quantity.`,
      });
    }
  });

  return {
    valid: cartItems.length > 0 && problems.length === 0,
    empty: cartItems.length === 0,
    problems,
  };
}

// ---------------- discounts and totals ----------------

export function normalizeCode(code) {
  return String(code || '').trim().toUpperCase();
}

// Only the larger discount applies; discounts never stack.
export function calcTotals(items, couponCode) {
  const lines = getCartLines(items);

  const subtotal = lines.reduce(
    (sum, line) => sum + line.lineTotal,
    0
  );

  const itemCount = lines.reduce(
    (sum, line) => sum + line.quantity,
    0
  );

  const options = [];

  if (
    studentDiscount &&
    normalizeCode(couponCode) === studentDiscount.code
  ) {
    options.push({
      type: 'student',
      label: `Student discount (${studentDiscount.percent}%)`,
      percent: studentDiscount.percent,
    });
  }

  if (itemCount >= BUNDLE_RULE.minItems) {
    options.push({
      type: 'bundle',
      label: `Bundle discount (${BUNDLE_RULE.percent}%)`,
      percent: BUNDLE_RULE.percent,
    });
  }

  const discount = options.reduce(
    (best, option) =>
      !best || option.percent > best.percent ? option : best,
    null
  );

  const discountAmount = discount
    ? Math.round((subtotal * discount.percent) / 100)
    : 0;

  return {
    subtotal,
    itemCount,
    discount,
    discountAmount,
    total: subtotal - discountAmount,
    bundleItemsAway:
      itemCount > 0 && itemCount < BUNDLE_RULE.minItems
        ? BUNDLE_RULE.minItems - itemCount
        : 0,
  };
}

// ---------------- delivery ----------------

export function calcDelivery(totalAfterDiscount) {
  const total = Number(totalAfterDiscount) || 0;

  if (total <= 0) return 0;

  return total >= DELIVERY.freeAbove
    ? 0
    : DELIVERY.charge;
}

// ---------------- final order totals ----------------

export function calcOrderTotals(items, couponCode) {
  const totals = calcTotals(items, couponCode);

  const deliveryCharge = calcDelivery(totals.total);

  return {
    ...totals,
    deliveryCharge,
    grandTotal: totals.total + deliveryCharge,
  };
}
