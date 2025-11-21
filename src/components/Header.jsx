import React from "react";
import "../styles/header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">Udemy</div>

      <nav className="nav">
        <a href="#">Categories</a>
        <a href="#">Teach on Udemy</a>
        <a href="#">Udemy Business</a>
      </nav>
    </header>
  );
}
