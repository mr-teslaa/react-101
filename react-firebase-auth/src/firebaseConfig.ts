import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAss0h7iytTJhlAZTlmnqwvtruM_0SA49M",
  authDomain: "react-firebase-auth-95204.firebaseapp.com",
  projectId: "react-firebase-auth-95204",
  storageBucket: "react-firebase-auth-95204.firebasestorage.app",
  messagingSenderId: "338805514761",
  appId: "1:338805514761:web:6e9580efaea90307a60ed8",
  measurementId: "G-PHJJS1TJ2E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;