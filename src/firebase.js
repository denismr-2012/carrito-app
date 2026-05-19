// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvq0sUcjnPudX4TedPSvRWO3DEkeMGzwY",
  authDomain: "carrito-app-fa6cb.firebaseapp.com",
  projectId: "carrito-app-fa6cb",
  storageBucket: "carrito-app-fa6cb.firebasestorage.app",
  messagingSenderId: "1071343987663",
  appId: "1:1071343987663:web:b52076b09358ad6ff540ba",
  measurementId: "G-NMNKD2HD4C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// export firestore, getauth, getstorage
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export { app };