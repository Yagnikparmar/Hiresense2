import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import googleIcon from "../assets/google1.png";
import "../pages/auth/Auth.css";

const GoogleLoginButton = ({ onSuccess, onError, text = "Continue with Google" }) => {

  const handleGoogleLogin = async () => {
    try {
      console.log("Starting Google login...");

      const result = await signInWithPopup(auth, googleProvider);

      const user = result.user;

      const userData = {
        name: user.displayName,
        email: user.email,
        uid: user.uid,
        photoURL: user.photoURL,
        idToken: await user.getIdToken(),
      };

      console.log("Google login successful:", userData);

      if (onSuccess) onSuccess(userData);

    } catch (error) {
      console.error("Google sign-in error:", error);
      
      // Don't treat popup cancellation as an error
      if (error.code === 'auth/cancelled-popup-request') {
        console.log("User cancelled Google sign-in popup");
        return;
      }
      
      if (onError) onError(error);
    }
  };

  return (
    <button type="button" className="google-login-btn" onClick={handleGoogleLogin}>
      <img src={googleIcon} alt="Google" />
      {text}
    </button>
  );
};

export default GoogleLoginButton;