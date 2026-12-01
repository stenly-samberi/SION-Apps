import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h2 className="footer-logo">VaultEdge</h2>
          <p>
            Helping businesses grow with innovative digital solutions and modern
            technology.
          </p>
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Our Team</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <ul>
            <li>
              <a href="#">Web Development</a>
            </li>
            <li>
              <a href="#">Mobile Apps</a>
            </li>
            <li>
              <a href="#">UI / UX Design</a>
            </li>
            <li>
              <a href="#">Consulting</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <ul>
            <li>📍 Ridgecamp MP 72</li>
            <li>📧 gki.viadolorosa72@gmail.com</li>
            <li>📞 +62 812 3456 7890</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 VaultEdge. All Rights Reserved.
      </div>
    </footer>
  );
}
