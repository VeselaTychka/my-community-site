// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAx5iFOdIssLhr5reYvgt-g-Dna7yPR5ak',
  authDomain: 'my-community-site-web.firebaseapp.com',
  projectId: 'my-community-site-web',
  storageBucket: 'my-community-site-web.firebasestorage.app',
  messagingSenderId: '618711293669',
  appId: '1:618711293669:web:620e36e237e582f4e4fe0c',
  measurementId: 'G-SZTH9TJQD0',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
