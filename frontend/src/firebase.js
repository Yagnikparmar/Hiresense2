// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCrWkgSpG8bAwe5poIcE1UxLeXeOi8j79s",
  authDomain: "hiresense-45834.firebaseapp.com",
  projectId: "hiresense-45834",
  storageBucket: "hiresense-45834.firebasestorage.app",
  messagingSenderId: "1030925454937",
  appId: "1:1030925454937:web:6d8774d71ce11bb102eb48",
  measurementId: "G-BHK0RZMLCP",
};

// Check if config is complete
const missingKeys = Object.keys(firebaseConfig).filter(
  (key) => !firebaseConfig[key],
);
if (missingKeys.length > 0) {
  console.error("Missing Firebase config keys:", missingKeys);
  throw new Error(
    "Firebase configuration is incomplete. Please check your firebase.js file.",
  );
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
export default app;
