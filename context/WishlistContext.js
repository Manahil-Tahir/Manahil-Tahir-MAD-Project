import { createContext, useCallback, useContext, useMemo, useEffect } from 'react';
import { STORAGE_KEYS } from '../services/storage';
import { usePersistentState } from '../services/usePersistentState';
import { getProduct } from '../data/products';
import { saveCloudSection, syncOrRestoreSection } from '../services/cloudSync';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const WishlistContext = createContext(null);
const DEFAULT_IDS = [];

function normalizeIds(saved) {
  if (!Array.isArray(saved)) return [];
  return [...new Set(saved.filter((id) => typeof id === 'string' && getProduct(id)))];
}

export function WishlistProvider({ children }) {
  const { value: ids, hydrated, getValue, isHydrated, commit } = usePersistentState(
    STORAGE_KEYS.wishlist,
    DEFAULT_IDS,
    normalizeIds
  );

  useEffect(() => onAuthStateChanged(auth, (user) => { if (user && hydrated) syncOrRestoreSection(user.uid, 'wishlist', getValue(), (remote) => commit(normalizeIds(remote))); }), [hydrated, getValue, commit]);

  const toggle = useCallback(
    (id) => {
      if (!isHydrated()) return;
      const current = getValue();
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      commit(next);
      saveCloudSection('wishlist', next);
    },
    [getValue, isHydrated, commit]
  );

  const has = useCallback((id) => ids.includes(id), [ids]);

  const value = useMemo(() => ({ ids, count: ids.length, hydrated, toggle, has }), [ids, hydrated, toggle, has]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
}
