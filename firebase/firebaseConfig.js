
import { getApp, getApps, initializeApp } from "firebase/app";

import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { getFirestore } from "firebase/firestore";

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVw7BCXL856tevGydhmt0MASWqEJnK3oE",
  authDomain: "craftora-project.firebaseapp.com",
  projectId: "craftora-project",
  storageBucket: "craftora-project.firebasestorage.app",
  messagingSenderId: "41415947390",
  appId: "1:41415947390:web:0f820940b7e7865c66142f",
  measurementId: "G-22XX9T46FP"
};
// Initialize Firebase only once
const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

// Initialize Authentication with persistent storage
let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  auth = getAuth(app);
}

// Initialize Firestore
const db = getFirestore(app);

export { app, auth, db };
