import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';

export async function saveCloudSection(section, data) {
  const user = auth.currentUser;
  if (!user) return false;
  try {
    await setDoc(doc(db, 'users', user.uid, 'data', section), {
      data,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return true;
  } catch (error) {
    console.warn(`Cloud sync failed (${section}):`, error?.message || error);
    return false;
  }
}

export async function syncOrRestoreSection(userId, section, localData, applyRemote) {
  const remote = await loadCloudSection(userId, section);
  if (remote !== null && remote !== undefined) {
    if (typeof applyRemote === 'function') await applyRemote(remote);
    return 'restored';
  }
  if (remote === undefined) return 'failed';
  await saveCloudSection(section, localData);
  return 'uploaded';
}

export async function loadCloudSection(userId, section) {
  try {
    const snapshot = await getDoc(doc(db, 'users', userId, 'data', section));
    return snapshot.exists() ? snapshot.data()?.data ?? null : null;
  } catch (error) {
    console.warn(`Cloud load failed (${section}):`, error?.message || error);
    return undefined;
  }
}
