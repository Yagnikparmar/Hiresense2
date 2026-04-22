import React, { useState } from "react";
import "../styles/ForgotPassword.css";

const ForgotPassword = ({ onClose }) => {
  const [forgotEmail, setForgotEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: forgotEmail }),
        },
      );
      const data = await res.json();

      if (res.ok) {
        setMessageType("success");
        setMessage("✓ Check your email for the password reset link!");
        setForgotEmail("");

        // Auto close after 3 seconds on success
        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        setMessageType("error");
        setMessage(
          data.message || "Error sending reset link. Please try again.",
        );
      }
    } catch (error) {
      console.error(error);
      setMessageType("error");
      setMessage("Error sending reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="forgot-password-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose} type="button">
          ✕
        </button>
        <h3>Forgot Password?</h3>
        <p className="modal-subtitle">
          Enter your email to receive a password reset link
        </p>

        {message && (
          <div
            className={`message ${messageType === "success" ? "success-message" : "error-message"}`}
          >
            <p>{message}</p>
          </div>
        )}

        <form onSubmit={handleForgotPassword}>
          <input
            type="email"
            placeholder="Enter your email"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            required
            disabled={loading}
          />
          <button type="submit" className="modal-submit-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <button
          className="modal-back-btn"
          onClick={onClose}
          type="button"
          disabled={loading}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
