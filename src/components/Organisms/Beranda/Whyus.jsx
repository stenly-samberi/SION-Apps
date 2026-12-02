import React from "react";
import Service1 from "../../../assets/service1.jpeg";
import Service2 from "../../../assets/service2.jpg";
import Service3 from "../../../assets/panti.jpeg";
import "./Whyus.css";
import { Truncate } from "../../../utils/Truncate";

const Whyus = () => {
  const newsData = [
    {
      category: "Diakonia",
      image: Service3,
      title: "Pelayanan Diakonia Panti Asuhan Kasih Hulda Timika ",
      description:
        "Pelayanan diakonia ini dilakukan pada tanggal 17 Oktober 2026, yang diwakilkan oleh majelis dan jemaat",
      date: "Oktober 2026",
    },
    {
      category: "Sidang Jemaat",
      image: Service2,
      title: "Sidang Jemaat XV",
      description:
        "Pada tanggal 22 November 2026, dilakukan sidang jemaat XV untuk evaluasi program pelayanan tahun 2026 dan rencana program jemaat tahun 2027 ",
      date: "November 2026",
    },
    {
      category: "Pelayanan",
      image: Service1,
      title: "Pelayanan Area Kerja Highland",
      description:
        "GKI Viadolorosa Ridgecamp melakukan pelayanan ke area kerja Highland untuk mendukung program BAMAG PTFI",
      date: "November 2026",
    },
  ];

  return (
    <>
      <section className="news">
        <div className="news-container">
          <div className="news-header">
            <span className="news-badge">BLOG & NEWS</span>

            <h2 className="news-title">
              <span> Our Service</span>
            </h2>

            <p className="news-description">
              Stay ahead with expert commentary, market analysis, and actionable
              financial tips.
            </p>
          </div>

          <div className="news-grid">
            {newsData.map((item, index) => (
              <article key={index} className="news-card">
                <div className="news-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="news-content">
                  <span className="news-category">{item.category}</span>

                  <h3>{Truncate(item.title, 43)}</h3>

                  <p>{Truncate(item.description, 90)}</p>

                  <div className="news-footer">
                    <span>{item.date}</span>

                    <a href="/">Read More →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Whyus;
