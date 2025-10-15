// src/lib/firebase/config.ts
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // This object will be populated by the backend.
  // DO NOT EDIT
};

function initializeServices() {
  const isConfigured = Object.values(firebaseConfig).every(
    (value) => value && value.length > 0
  );
  if (!isConfigured) {
    console.warn(
      'Firebase is not configured. Please add your Firebase project configuration.'
    );
    return {
      auth: null,
      firestore: null,
      app: null,
    };
  }

  const apps = getApps();
  const app =
    apps.length > 0
      ? apps[0]
      : initializeApp(firebaseConfig);

  const auth = getAuth(app);
  const firestore = getFirestore(app);

  return { auth, firestore, app };
}

export const { auth, firestore, app } = initializeServices();
