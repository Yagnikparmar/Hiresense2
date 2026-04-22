import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  const styles = {
    footer: {
      background: "#0b1a2b",
      color: "#e2e8f0",
      padding: "50px 20px 20px",
    },
    container: {
      maxWidth: "1200px",
      margin: "auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "30px",
    },
    logo: {
      fontSize: "24px",
      fontWeight: "700",
      color: "#ffffff",
    },
    accent: {
      color: "#38bdf8", // 🔥 Updated HireSense color
    },
    text: {
      fontSize: "14px",
      marginTop: "10px",
      color: "#94a3b8",
      lineHeight: "1.6",
    },
    heading: {
      marginBottom: "10px",
      color: "#fff",
    },
    link: {
      display: "block",
      color: "#94a3b8",
      textDecoration: "none",
      marginBottom: "6px",
      fontSize: "14px",
    },
    social: {
      display: "flex",
      gap: "12px",
      marginTop: "15px",
      fontSize: "18px",
      cursor: "pointer",
    },
    newsletter: {
      display: "flex",
      gap: "8px",
      marginTop: "10px",
    },
    input: {
      flex: 1,
      padding: "8px",
      borderRadius: "5px",
      border: "none",
      outline: "none",
    },
    button: {
      padding: "8px 12px",
      background: "#38bdf8",
      border: "none",
      borderRadius: "5px",
      color: "#fff",
      cursor: "pointer",
    },
    bottom: {
      borderTop: "1px solid #1e293b",
      marginTop: "40px",
      paddingTop: "15px",
      textAlign: "center",
      fontSize: "13px",
      color: "#94a3b8",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* ===== BRAND ===== */}
        <div>
          <h2 style={styles.logo}>
            Hire<span style={styles.accent}>Sense</span>
          </h2>
          <p style={styles.text}>
            HireSense helps you find the best jobs using AI-powered tools.
          </p>

          <div style={styles.social}>
            <FaLinkedin />
            <FaGithub />
            <FaEnvelope />
          </div>
        </div>

        {/* ===== QUICK LINKS ===== */}
        <div>
          <h4 style={styles.heading}>Quick Links</h4>
          <Link to="/" style={styles.link}>
            Home
          </Link>
          <Link to="/jobs" style={styles.link}>
            Jobs
          </Link>
          <Link to="/about" style={styles.link}>
            About
          </Link>
          <Link to="/contact" style={styles.link}>
            Contact
          </Link>
        </div>

        {/* ===== SUPPORT ===== */}
        <div>
          <h4 style={styles.heading}>Support</h4>
          <a href="javascript:void(0)" style={styles.link}>
            Help Center
          </a>
          <a href="javascript:void(0)" style={styles.link}>
            Privacy Policy
          </a>
          <a href="javascript:void(0)" style={styles.link}>
            Terms & Conditions
          </a>
        </div>

        {/* ===== NEWSLETTER ===== */}
        <div>
          <h4 style={styles.heading}>Get Job Alerts 🔔</h4>
          <p style={styles.text}>Subscribe for latest job updates</p>

          <div style={styles.newsletter}>
            <input
              type="email"
              placeholder="Enter email"
              style={styles.input}
            />
            <button style={styles.button}>Subscribe</button>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM ===== */}
      <div style={styles.bottom}>© {year} HireSense. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
