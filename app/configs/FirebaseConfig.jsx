// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.PUBLIC_FIREBASE_API_KEY,
  authDomain: "ai-logo-generator-cea0f.firebaseapp.com",
  projectId: "ai-logo-generator-cea0f",
  storageBucket: "ai-logo-generator-cea0f.firebasestorage.app",
  messagingSenderId: "1073163930091",
  appId: "1:1073163930091:web:112f7c3c0df038c60ab1ae",
  measurementId: "G-Q0FRBPSTKB",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app)
