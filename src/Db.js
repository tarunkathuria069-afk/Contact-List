// Import the functions you need from the SDKs you need
import firebase from "firebase/compat/app";

import "firebase/compat/database";
import "firebase/compat/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAM8MuBuS4tG8yidw9IaBq8gXVcYyvMbG4",
  authDomain: "contact-list-6f6ee.firebaseapp.com",
  projectId: "contact-list-6f6ee",
  storageBucket: "contact-list-6f6ee.firebasestorage.app",
  messagingSenderId: "467179967824",
  appId: "1:467179967824:web:60a42c7089ebce3e624855",
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = app.database();
export default db;
