import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  remove,
  onValue,
  push,
  child,
} from "firebase/database";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  type User,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCyY9agKHYWAepvXg2l1v0KrOJf3F0QLxg",
  authDomain: "iiitdm-13fea.firebaseapp.com",
  databaseURL: "https://iiitdm-13fea-default-rtdb.firebaseio.com",
  projectId: "iiitdm-13fea",
  storageBucket: "iiitdm-13fea.firebasestorage.app",
  messagingSenderId: "470899876124",
  appId: "1:470899876124:web:feae094a278bb91e2f5ad9",
  measurementId: "G-HJHY1TY4T5",
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);

// Persist sessions across reloads
setPersistence(auth, browserLocalPersistence).catch(() => {});

// Per-user namespacing helper. Pass uid; returns "users/{uid}/{path}".
export const userPath = (uid: string, path: string) => `users/${uid}/${path}`;

export {
  ref,
  set,
  get,
  update,
  remove,
  onValue,
  push,
  child,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
};
export type { User };
