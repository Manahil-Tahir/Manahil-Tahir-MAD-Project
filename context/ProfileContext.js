import { createContext, useCallback, useContext, useMemo, useEffect } from 'react';
import { STORAGE_KEYS } from '../services/storage';
import { usePersistentState } from '../services/usePersistentState';
import { PAYMENT_METHODS } from '../services/cartLogic';
import { saveCloudSection, syncOrRestoreSection } from '../services/cloudSync';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const ProfileContext = createContext(null);

const DEFAULT_PROFILE = { name: '', phone: '', address: '', city: '', email: '', location: '', deliveryNote: '', savedLocations: [] };
const DEFAULT_PREFS = { paymentMethodId: 'cod', appearanceMode: 'system' };

function str(v) {
  return typeof v === 'string' ? v : '';
}

function normalizeProfile(saved) {
  const s = saved && typeof saved === 'object' ? saved : {};
  return { name: str(s.name), phone: str(s.phone), address: str(s.address), city: str(s.city), email: str(s.email), location: str(s.location), deliveryNote: str(s.deliveryNote), savedLocations: Array.isArray(s.savedLocations) ? s.savedLocations.filter((x) => x && typeof x.id === 'string').slice(0, 20) : [], coordinates: s.coordinates && Number.isFinite(s.coordinates.latitude) && Number.isFinite(s.coordinates.longitude) ? { latitude: s.coordinates.latitude, longitude: s.coordinates.longitude } : null };
}

function normalizePrefs(saved) {
  const s = saved && typeof saved === 'object' ? saved : {};
  const ok = PAYMENT_METHODS.some((m) => m.id === s.paymentMethodId);
  const appearanceMode = ['system', 'light', 'dark'].includes(s.appearanceMode) ? s.appearanceMode : 'system';
  return { paymentMethodId: ok ? s.paymentMethodId : DEFAULT_PREFS.paymentMethodId, appearanceMode };
}

// Stores only the customer's name, phone, address and city (plus app preferences).
// No passwords and no payment details are ever stored.
export function ProfileProvider({ children }) {
  const p = usePersistentState(STORAGE_KEYS.profile, DEFAULT_PROFILE, normalizeProfile);
  const f = usePersistentState(STORAGE_KEYS.preferences, DEFAULT_PREFS, normalizePrefs);

  useEffect(() => onAuthStateChanged(auth, (user) => {
    if (!user || !p.hydrated || !f.hydrated) return;
    syncOrRestoreSection(user.uid, 'profile', p.getValue(), (remote) => p.commit(normalizeProfile(remote)));
    syncOrRestoreSection(user.uid, 'preferences', f.getValue(), (remote) => f.commit(normalizePrefs(remote)));
  }), [p.hydrated, f.hydrated, p.getValue, p.commit, f.getValue, f.commit]);

  const updateProfile = useCallback(
    async (changes) => {
      if (!p.isHydrated()) return Promise.resolve(false);
      const next = normalizeProfile({ ...p.getValue(), ...changes });
      const saved = await p.commit(next);
      if (saved) await saveCloudSection('profile', next);
      return saved;
    },
    [p.isHydrated, p.getValue, p.commit]
  );

  const updatePreferences = useCallback(
    async (changes) => {
      if (!f.isHydrated()) return Promise.resolve(false);
      const next = normalizePrefs({ ...f.getValue(), ...changes });
      const saved = await f.commit(next);
      if (saved) await saveCloudSection('preferences', next);
      return saved;
    },
    [f.isHydrated, f.getValue, f.commit]
  );

  const hydrated = p.hydrated && f.hydrated;
  const value = useMemo(
    () => ({ profile: p.value, preferences: f.value, hydrated, updateProfile, updatePreferences }),
    [p.value, f.value, hydrated, updateProfile, updatePreferences]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
}
