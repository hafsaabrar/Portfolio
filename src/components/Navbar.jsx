import React from "react";
import { Sun, Moon, FileText } from "lucide-react";

const Navbar = ({ name, darkMode, setDarkMode, onOpenResume }) => {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <a href="#home" className="brand-logo">
          {name}
        </a>

        <nav className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

          <button
            type="button"
            className="nav-btn-link"
            onClick={onOpenResume}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            <FileText size={16} />
            Resume
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;