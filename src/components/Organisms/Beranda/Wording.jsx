import React from "react";
import "./Wording.css";
import Ministry from "../../../assets/ministry.png";

const Wording = () => {
  return (
    <div>
      <section className="pastor">
        <div className="pastor-container">
          <div className="pastor-content">
            <span className="pastor-badge">KETUA PHMJ</span>

            <h2 className="pastor-title">Pdt. Pilemon Foisa, S.Si</h2>

            <p>
              Jemaat GKI Viadolorosa Ridgecamp adalah persekutuan orang-orang
              percaya,yang dipanggil keluar dari kegelapan masuk kedalam terang
              kasih Kristus yang Ajaib untuk menyatakan maksud dan kehedak Tuhan
              melalui persekutuan Kesaksian dan Pelayanan Kasih kepada semua
              orang ditengah dunia kerja untuk hormat dan kemuliaan kepada Allah
              yang telah mengaruniakan Keselamatan
            </p>

            <p>
              Melalui Ibadah Syukur Ulang Tahun Ke-14 ini, Jemaat GKI
              Viadolorosa Ridgecamp dipanggil untuk menjadi Gereja yang membawa
              terang kasih Kristus bagi semua orang
            </p>

            <p>Tuhan Yesus Memberkati</p>

            <button className="pastor-btn">Lihat Selengkapnya</button>
          </div>

          <div className="pastor-image-wrapper">
            <div className="circle-bg"></div>

            <img
              src={Ministry}
              alt="Pastor"
              className="pastor-image"
              style={{ maxWidth: "100%" }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Wording;
