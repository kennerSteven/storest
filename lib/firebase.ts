import { initializeApp, getApps, getApp } from "firebase/app";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Evita inicializar Firebase más de una vez en desarrollo (Hot Reload)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);

// Bandera global para evitar reconectar el emulador en cada recarga de Next.js
const globalForFirebase = globalThis as unknown as {
  firestoreEmulatorConnected?: boolean;
};

// En desarrollo usa el emulador local (127.0.0.1:8080); en producción usa la nube
if (
  process.env.NODE_ENV === "development" &&
  !globalForFirebase.firestoreEmulatorConnected
) {
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  globalForFirebase.firestoreEmulatorConnected = true;
}
