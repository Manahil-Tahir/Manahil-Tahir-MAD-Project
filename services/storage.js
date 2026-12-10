import AsyncStorage from '@react-native-async-storage/async-storage';

// One place for every AsyncStorage key used by Craftora.
// NEVER store card numbers, CVV or any payment credentials here.
export const STORAGE_KEYS = {
  cart: 'craftora.cart',
  wishlist: 'craftora.wishlist',
  profile: 'craftora.profile',
  orders: 'craftora.orders',
  preferences: 'craftora.preferences',
  stockAlerts: 'craftora.stockAlerts',
  reviews: 'craftora.reviews',
};

// Returns the saved value, or `fallback` when nothing is saved,
// the JSON is corrupted, or storage fails. Never throws.
export async function loadJSON(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null || raw === undefined || raw === '') return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

// Returns true when saved, false on any failure. Never throws.
export async function saveJSON(key, value) {
  try {
    const text = JSON.stringify(value);
    if (typeof text !== 'string') return false;
    await AsyncStorage.setItem(key, text);
    return true;
  } catch (e) {
    return false;
  }
}

export async function removeKey(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (e) {
    return false;
  }
}

export async function clearAppData() {
  try {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    return true;
  } catch (e) {
    return false;
  }
}
