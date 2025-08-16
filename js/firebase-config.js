// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3Rl0mZtRqDQrHQf2fCVN2DiP9ndcjbjM",
  authDomain: "gym-management-system-5cfb8.firebaseapp.com",
  projectId: "gym-management-system-5cfb8",
  storageBucket: "gym-management-system-5cfb8.firebasestorage.app",
  messagingSenderId: "705931390568",
  appId: "1:705931390568:web:254b68cab30887551c15dd",
  measurementId: "G-4EK6G2TVH4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);