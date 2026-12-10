import { createContext, useCallback, useContext, useMemo, useEffect } from 'react';
import { getProduct } from '../data/products';
import { getKit } from '../data/kits';
import { STORAGE_KEYS } from '../services/storage';
import { usePersistentState } from '../services/usePersistentState';
import { saveCloudSection, syncOrRestoreSection } from '../services/cloudSync';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const CartContext = createContext(null);
const DEFAULT_CART = { items: [], couponCode: '', giftDetails: null };
function normalizeCart(saved) {
  const source = saved && typeof saved === 'object' ? saved : {};
  const items = Array.isArray(source.items) ? source.items.filter((x) => x && (typeof x.productId === 'string' || typeof x.kitId === 'string') && Number(x.quantity) > 0).map((x) => ({ ...(x.kitId ? { kitId: x.kitId } : { productId: x.productId }), quantity: Math.max(1, Math.floor(Number(x.quantity)) ) })) : [];
  return { items, couponCode: typeof source.couponCode === 'string' ? source.couponCode : '', giftDetails: source.giftDetails && typeof source.giftDetails === 'object' ? { recipient: String(source.giftDetails.recipient || ''), message: String(source.giftDetails.message || ''), productIds: Array.isArray(source.giftDetails.productIds) ? source.giftDetails.productIds.filter((id) => typeof id === 'string') : [] } : null };
}

export function CartProvider({ children }) {
  const state = usePersistentState(STORAGE_KEYS.cart, DEFAULT_CART, normalizeCart);
  const data = state.value || DEFAULT_CART;
  const items = data.items || [];
  const couponCode = data.couponCode || '';
  const giftDetails = data.giftDetails || null;
  useEffect(() => onAuthStateChanged(auth, (user) => { if (user && state.hydrated) syncOrRestoreSection(user.uid, 'cart', state.getValue(), (remote) => state.commit(normalizeCart(remote))); }), [state.hydrated, state.getValue, state.commit]);
  const commitCart = useCallback((next) => { state.commit(next); saveCloudSection('cart', next); }, [state.commit]);

  const addToCart = useCallback((productId, quantity = 1) => {
    const product = getProduct(productId);
    const current = state.getValue();
    if (!product || product.stock <= 0) return { added: 0, capped: false };
    const existing = current.items.find((x) => x.productId === productId);
    const currentQty = existing ? existing.quantity : 0;
    const add = Math.min(Math.max(0, Math.floor(quantity)), Math.max(0, product.stock - currentQty));
    if (!add) return { added: 0, capped: true };
    const nextItems = existing ? current.items.map((x) => x.productId === productId ? { ...x, quantity: x.quantity + add } : x) : [...current.items, { productId, quantity: add }];
    commitCart({ ...current, items: nextItems });
    return { added: add, capped: add < quantity };
  }, [state.getValue, commitCart]);

  const addMany = useCallback((entries) => {
    const current = state.getValue();
    let nextItems = [...current.items];
    const results = [];
    (Array.isArray(entries) ? entries : []).forEach((entry) => {
      const product = getProduct(entry.productId);
      const qty = Math.max(0, Math.floor(Number(entry.quantity) || 0));
      if (!product || product.stock <= 0 || !qty) { results.push({ productId: entry.productId, added: 0, capped: false }); return; }
      const existing = nextItems.find((x) => x.productId === product.id);
      const currentQty = existing ? existing.quantity : 0;
      const added = Math.min(qty, Math.max(0, product.stock - currentQty));
      if (added) nextItems = existing ? nextItems.map((x) => x.productId === product.id ? { ...x, quantity: x.quantity + added } : x) : [...nextItems, { productId: product.id, quantity: added }];
      results.push({ productId: product.id, added, capped: added < qty });
    });
    commitCart({ ...current, items: nextItems });
    return { results };
  }, [state.getValue, commitCart]);

  const addKitToCart = useCallback((kitId, quantity = 1) => {
    const kit = getKit(kitId);
    if (!kit) return { added: 0, capped: false };
    const current = state.getValue();
    const existing = current.items.find((x) => x.kitId === kitId);
    const currentQty = existing ? existing.quantity : 0;
    const add = Math.min(Math.max(0, Math.floor(Number(quantity) || 0)), Math.max(0, 20 - currentQty));
    if (!add) return { added: 0, capped: true };
    const nextItems = existing
      ? current.items.map((x) => x.kitId === kitId ? { ...x, quantity: x.quantity + add } : x)
      : [...current.items, { kitId, quantity: add }];
    commitCart({ ...current, items: nextItems });
    return { added: add, capped: add < quantity };
  }, [state.getValue, commitCart]);

  const removeFromCart = useCallback((productId) => { const current = state.getValue(); commitCart({ ...current, items: current.items.filter((x) => (x.productId || `kit:${x.kitId}`) !== productId) }); }, [state.getValue, commitCart]);
  const updateQuantity = useCallback((productId, quantity) => { const isKit = String(productId).startsWith('kit:'); const kitId = isKit ? String(productId).slice(4) : null; const product = isKit ? getKit(kitId) : getProduct(productId); if (!product) return; const current = state.getValue(); const qty = Math.floor(Number(quantity) || 0); const nextItems = qty <= 0 ? current.items.filter((x) => (x.productId || `kit:${x.kitId}`) !== productId) : current.items.map((x) => (isKit ? x.kitId === kitId : x.productId === productId) ? { ...x, quantity: Math.min(qty, isKit ? 20 : product.stock) } : x); commitCart({ ...current, items: nextItems }); }, [state.getValue, commitCart]);
  const clearCart = useCallback(() => commitCart({ items: [], couponCode: '', giftDetails: null }), [commitCart]);
  const setGiftDetails = useCallback((details) => { const current = state.getValue(); commitCart({ ...current, giftDetails: details ? { recipient: String(details.recipient || ''), message: String(details.message || ''), productIds: Array.isArray(details.productIds) ? details.productIds : [] } : null }); }, [state.getValue, commitCart]);
  const applyCoupon = useCallback((code) => { const normalized = String(code || '').trim().toUpperCase(); if (!normalized) return { ok: false, message: 'Please enter a coupon code.' }; const current = state.getValue(); commitCart({ ...current, couponCode: normalized }); return { ok: true, message: 'Coupon applied successfully.' }; }, [state.getValue, commitCart]);
  const removeCoupon = useCallback(() => { const current = state.getValue(); commitCart({ ...current, couponCode: '' }); }, [state.getValue, commitCart]);
  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const cartTotal = useMemo(() => items.reduce((sum, item) => { const p = item.kitId ? getKit(item.kitId) : getProduct(item.productId); return sum + (p ? p.price * item.quantity : 0); }, 0), [items]);
  const value = useMemo(() => ({ items, cart: items, hydrated: state.hydrated, couponCode, giftDetails, count, cartCount: count, cartTotal, addToCart, addMany, addKitToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon, setGiftDetails }), [items, state.hydrated, couponCode, giftDetails, count, cartTotal, addToCart, addMany, addKitToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon, setGiftDetails]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error('useCart must be used inside CartProvider'); return context; }
