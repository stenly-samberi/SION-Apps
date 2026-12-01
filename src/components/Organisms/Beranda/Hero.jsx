import React from "react";
import HeroImg from "../../../assets/gereja.png";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* LEFT */}
        <div className="hero-content">
          <h1 className="hero-title">
            Tahun Pelayanan 2026 <br />
          </h1>
          <h2 className="hero-title2">
            Tahun <br />
            <span> Kepedulian</span>
          </h2>
          <p className="hero-description">
            Gereja Viadolorosa hadir untuk membangun iman, mempererat
            persekutuan, dan mendampingi setiap jemaat dalam perjalanan rohani
            mereka.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Daftar Jemaat</button>

            <button className="btn-secondary">Selengkapnya</button>
          </div>

          {/* <div className="hero-stats">
            <div className="stat">
              <h2>1000+</h2>
              <p>Jemaat Aktif</p>
            </div>

            <div className="stat">
              <h2>97%</h2>
              <p>Community Satisfaction</p>
            </div>

            <div className="stat">
              <h2>20+</h2>
              <p>Years Ministry</p>
            </div>
          </div> */}
        </div>

        {/* RIGHT */}
        <div className="hero-image">
          <img
            src={HeroImg}
            alt="Church Community"
            style={
              {
                // width: "40rem",
                // height: "500px",
                // objectFit: "contain",
              }
            }
          />

          {/* <div className="floating-card">
            <h3>+500</h3>
            <p>New Members This Year</p>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
