import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBJ7Qn9s-Cc5PYm7XMa9Nh0NJvHdzRPamA",
  authDomain: "lab5app-610da.firebaseapp.com",
  projectId: "lab5app-610da",
  storageBucket: "lab5app-610da.firebasestorage.app",
  messagingSenderId: "488182896690",
  appId: "1:488182896690:web:4c6e52ca54ba36bb47c42b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
