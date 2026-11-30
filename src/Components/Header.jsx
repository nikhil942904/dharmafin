import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        <Link to="/">
          <img
            src="/dlogo.png.jpeg"
            alt="Dharma Fin Solutions"
          />
        </Link>
      </div>

      <div className="logo">
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/blogs">Blogs</Link>
      </nav>

    </header>
  );
}

export default Header;