import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h2 className="footer-logo">GKI Viadolorosa Ridgecamp</h2>
          {/* <p>
            Helping businesses grow with innovative digital solutions and modern
            technology.
          </p> */}
        </div>

        {/* <div className="footer-column">
          <h3></h3>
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
        </div> */}

        <div className="footer-column">
          <h3>Social Media</h3>
          <ul>
            <li>
              <a href="http://www.youtube.com/@gkiviadolorosaridgecamp5889">
                YouTube
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/gki_viadolorosarc?hvrq=dXF4NjlhMTkwamlm">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/share/1Lum3hAk3G/?mibextid=wwXIfr">
                Facebook
              </a>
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
        © 2026 Developed by Multimedia Viadolorosa
      </div>
    </footer>
  );
}
