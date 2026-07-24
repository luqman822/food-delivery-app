import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAP4gxjK-TetR5aG1k9ImUMpqyCxTKmcoQ",
  authDomain: "foodexpress-807d4.firebaseapp.com",
  projectId: "foodexpress-807d4",
  storageBucket: "foodexpress-807d4.firebasestorage.app",
  messagingSenderId: "415753085743",
  appId: "1:415753085743:web:e625bca2c69724817c37da"
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const db = getFirestore(app);