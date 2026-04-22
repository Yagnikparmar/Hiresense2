import React from "react";
import "../../styles/auth.css";

const GoogleButton = ({ onClick, text }) => {
    return (
        <button className="social-btn google-btn" onClick={onClick}>
            <img 
                src="https://www.gstatic.com/firebaseapp/v8.2.0/images/google.png" 
                alt="Google" 
                className="google-icon" 
            />
            {text}
        </button>
    );
};

export default GoogleButton;