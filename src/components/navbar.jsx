import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Udemy</div>

      <div className="nav-links">
        <a href="#">Categories</a>
        <a href="#">Udemy Business</a>
        <a href="#">Teach on Udemy</a>
      </div>

      <div className="nav-actions">
        <button className="login">Log in</button>
        <button className="signup">Sign up</button>
      </div>
    </nav>
  );
}
