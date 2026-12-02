import { useEffect, useState } from "react";
import "./Navbar.css";
import Logo from "../../../assets/logoGKI.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const scrollHandler = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", scrollHandler);

    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <a href="/" className="logo">
            <img src={Logo} className="logo-icon"></img>
            <span className="logo-text">GKI Viadolorosa Ridgecamp</span>
          </a>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About us</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <div className="navbar-actions">
            <button className="cta-btn">Daftar!</button>
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
