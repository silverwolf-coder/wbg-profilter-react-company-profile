// src/Header.js
import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={{
      background: "#f8fafd",
      padding: "18px 0",
      borderBottom: "1px solid #e7e7e7",
      marginBottom: 24,
      textAlign: "center"
    }}>
      <nav>
        <Link to="/" style={{ margin: "0 18px", fontWeight: 600 }}>Home</Link>
        <Link to="/" style={{ margin: "0 18px", fontWeight: 600 }}>Products</Link>
        <Link to="/" style={{ margin: "0 18px", fontWeight: 600 }}>Services</Link>
        <Link to="/" style={{ margin: "0 18px", fontWeight: 600 }}>Projects</Link>
        <Link to="/" style={{ margin: "0 18px", fontWeight: 600 }}>Contact</Link>
      </nav>
    </header>
  );
}
