import { getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig, firebaseConfigured } from '../config/firebaseConfig';

const firebaseApp = firebaseConfigured
  ? getApps().find((app) => app.name === 'smart-grocery-site') ??
    initializeApp(firebaseConfig, 'smart-grocery-site')
  : null;

export const db = firebaseApp ? getFirestore(firebaseApp) : null;
