import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA3tYt-bntPwdFcUTxonzZOekrsW-hBlEvc",
  authDomain: "betu-club-portal.firebaseapp.com",
  projectId: "betu-club-portal",
  storageBucket: "betu-club-portal.firebasestorage.app",
  messagingSenderId: "74215650217",
  appId: "1:74215650217:web:299848a37678aeacf44ab8",
  measurementId: "G-DW7LLQE8YV"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);