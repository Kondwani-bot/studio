
// src/lib/firebase/config.ts
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAvMTQ5Y7bZvQ7I6ZPWsC8MWDCVIK0te8I",
  authDomain: "school-1-database.firebaseapp.com",
  projectId: "school-1-database",
  storageBucket: "school-1-database.appspot.com",
  messagingSenderId: "846539216341",
  appId: "1:846539216341:web:23b2bf33fdacd2a5bf595c",
  measurementId: "G-MS1VRPPTGX"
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
      googleProvider: null,
    };
  }

  const apps = getApps();
  const app =
    apps.length > 0
      ? apps[0]
      : initializeApp(firebaseConfig);

  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const googleProvider = new GoogleAuthProvider();

  return { auth, firestore, app, googleProvider };
}

export const { auth, firestore, app, googleProvider } = initializeServices();
