import { initializeApp, getApps, getApp } from "firebase/app";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectStorageEmulator, getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

if (process.env.NODE_ENV === "development") {
  try {
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
    console.log("[Firebase] Firestore conectado al emulador 127.0.0.1:8080");
  } catch {
    // Ya estaba conectado al emulador
  }

  try {
    connectStorageEmulator(storage, "127.0.0.1", 9199);
    console.log("[Firebase] Storage conectado al emulador 127.0.0.1:9199");
  } catch {
    // Ya estaba conectado al emulador
  }
}

export { app, db, storage };
