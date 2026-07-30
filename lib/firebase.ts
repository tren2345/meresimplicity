import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCoNQc6PW14BzHqWV3aow2aaounCq-Bt-o",
  authDomain: "letschat-34e10.firebaseapp.com",
  projectId: "letschat-34e10",
  storageBucket: "letschat-34e10.firebasestorage.app",
  messagingSenderId: "1040062992519",
  appId: "1:1040062992519:web:9a273ed2fb3e6cfb7c6822",
  measurementId: "G-Z4SRJT3HMQ"
};

// Initialize Firebase only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics safely (only runs in browser where supported)
let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, db, analytics };
