// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByxZpiHbRI2qpwH7OZNNwJYQr1P5ErQxs",
  authDomain: "fire-base-3-68466.firebaseapp.com",
  projectId: "fire-base-3-68466",
  storageBucket: "fire-base-3-68466.firebasestorage.app",
  messagingSenderId: "953557691849",
  appId: "1:953557691849:web:5ba9ac28a5ffc5acdccc18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);