import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA5zx1a07oslURQSuoimaPjxh3S76wznKw",
  authDomain: "back-end-pablo.firebaseapp.com",
  projectId: "back-end-pablo",
  storageBucket: "back-end-pablo.firebasestorage.app",
  messagingSenderId: "523896222008",
  appId: "1:523896222008:web:4e1f643606ff36521f51cd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);