import { createContext, useCallback, useContext, useMemo, useEffect } from 'react';
import { STORAGE_KEYS } from '../services/storage';
import { usePersistentState } from '../services/usePersistentState';
import { PAYMENT_METHODS, calcOrderTotals, getCartLines, validateCartStock } from '../services/cartLogic';
import { saveCloudSection, syncOrRestoreSection } from '../services/cloudSync';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const OrdersContext = createContext(null);
const DEFAULT_ORDERS = [];

export const ORDER_STATUSES = ['Placed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

function normalizeOrders(saved) {
  if (!Array.isArray(saved)) return [];
  return saved.filter((o) => o && typeof o.id === 'string' && Array.isArray(o.lines) && o.totals);
}

function generateOrderId(existing) {
  const d = new Date();
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  let id;
  do {
    id = `CRF-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
  } while (existing.some((o) => o.id === id));
  return id;
}

export function OrdersProvider({ children }) {
  const { value: orders, hydrated, getValue, isHydrated, commit } = usePersistentState(
    STORAGE_KEYS.orders,
    DEFAULT_ORDERS,
    normalizeOrders
  );

  useEffect(() => onAuthStateChanged(auth, (user) => { if (user && hydrated) syncOrRestoreSection(user.uid, 'orders', getValue(), (remote) => commit(normalizeOrders(remote))); }), [hydrated, getValue, commit]);

  // Creates and saves an order. Resolves to { ok: true, order } or { ok: false, error }.
  // The caller must clear the cart ONLY when ok is true.
  const createOrder = useCallback(
    async ({ customer, items, couponCode, paymentMethodId, paymentInfo, giftDetails }) => {
      if (!isHydrated()) return { ok: false, error: 'Saved data is still loading. Please try again.' };

      const stock = validateCartStock(items);
      if (stock.empty) return { ok: false, error: 'Your cart is empty.' };
      if (!stock.valid) return { ok: false, error: stock.problems.map((p) => p.message).join('\n') };

      const method = PAYMENT_METHODS.find((m) => m.id === paymentMethodId);
      if (!method) return { ok: false, error: 'Please choose a payment method.' };

      const existing = getValue();
      const t = calcOrderTotals(items, couponCode);
      const order = {
        id: generateOrderId(existing),
        createdAt: new Date().toISOString(),
        status: 'Placed',
        customer,
        giftDetails: giftDetails ? { recipient: String(giftDetails.recipient || ''), message: String(giftDetails.message || ''), productIds: Array.isArray(giftDetails.productIds) ? giftDetails.productIds : [] } : null,
        lines: getCartLines(items).map((l) => ({
          productId: l.product.id,
          name: l.product.name,
          unitPrice: l.product.price,
          quantity: l.quantity,
          lineTotal: l.lineTotal,
        })),
        totals: {
          subtotal: t.subtotal,
          itemCount: t.itemCount,
          discountLabel: t.discount ? t.discount.label : '',
          discountAmount: t.discountAmount,
          deliveryCharge: t.deliveryCharge,
          grandTotal: t.grandTotal,
        },
        payment: { methodId: method.id, label: method.label, status: method.id === 'bank-transfer' ? 'Awaiting transfer verification' : 'Pay on delivery', transferInfo: method.id === 'bank-transfer' ? { senderName: String(paymentInfo?.senderName || '').trim(), senderBank: String(paymentInfo?.senderBank || '').trim(), transactionReference: String(paymentInfo?.transactionReference || '').trim(), accountLast4: String(paymentInfo?.accountLast4 || '').trim() } : null },
      };

      const saved = await commit([order, ...existing], { requireSaved: true });
      if (!saved) {
        return { ok: false, error: 'Your order could not be saved on this phone. Your cart was not cleared - please try again.' };
      }
      await saveCloudSection('orders', [order, ...existing]);
      return { ok: true, order };
    },
    [getValue, isHydrated, commit]
  );

  const getOrder = useCallback((id) => orders.find((o) => o.id === id) || null, [orders]);

  const value = useMemo(() => ({ orders, hydrated, createOrder, getOrder }), [orders, hydrated, createOrder, getOrder]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider');
  return ctx;
}
