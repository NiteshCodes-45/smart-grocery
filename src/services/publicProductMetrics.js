import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/client';

const PLAY_STORE_INSTALL_RANGE_PATTERN = /^\d+[KMB]?\+$/;

export async function getPublicInstallRange() {
  if (!db) {
    throw new Error('Firebase is not configured; the public install range cannot be loaded.');
  }

  const snapshot = await getDoc(doc(db, 'publicProductMetrics', 'smart-grocery'));

  if (!snapshot.exists()) {
    return null;
  }

  const range = snapshot.data().installRange;

  if (typeof range !== 'string' || !PLAY_STORE_INSTALL_RANGE_PATTERN.test(range)) {
    throw new Error('The saved Smart Grocery Play Store install range is invalid.');
  }

  return range;
}
