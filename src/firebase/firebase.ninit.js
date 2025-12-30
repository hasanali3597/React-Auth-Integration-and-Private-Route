// Import the functions you need from the SDKs you need
//denzare
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyASRdYGFq7rSWgh_yR9Ul84cahTy1sI4bA",
  authDomain: "react-auth-private-route-120ce.firebaseapp.com",
  projectId: "react-auth-private-route-120ce",
  storageBucket: "react-auth-private-route-120ce.firebasestorage.app",
  messagingSenderId: "69026498418",
  appId: "1:69026498418:web:cb79c11d2fe21f1bcfbfeb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
