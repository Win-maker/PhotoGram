// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyAhDSq_VtcbgjjS5anDFwLqvUqvF9lZ1tk",
  authDomain: "photogram-f7683.firebaseapp.com",
  projectId: "photogram-f7683",
  storageBucket: "photogram-f7683.firebasestorage.app",
  messagingSenderId: "983357166474",
  appId: "1:983357166474:web:c42f6c8abb2fe6bea6ee73"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app)
export default app;