// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAlawEhkQQm7Jfy55HO271uTMzOhpMxRsA",
  authDomain: "netflixgpt-224a4.firebaseapp.com",
  projectId: "netflixgpt-224a4",
  storageBucket: "netflixgpt-224a4.firebasestorage.app",
  messagingSenderId: "458000306463",
  appId: "1:458000306463:web:e394d483ebb5f0b3fa602a",
  measurementId: "G-TLWYBEW030"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
