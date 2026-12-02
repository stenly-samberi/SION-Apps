import React from "react";
import "./Balance.css";

const Balance = () => {
  return (
    <>
      <section className="cashflow">
        <div className="cashflow-header">
          <h2>Info Keuangan Jemaat</h2>
          {/* <p>Pantau kondisi keuangan dan transaksi dengan mudah</p> */}
        </div>

        <div className="cashflow-grid">
          <div className=" cashflow-card pemasukan ">
            <h3>Pemasukan</h3>
            <h4>Rp 21.996.000</h4>
            <p>Total penerimaan bulan ini</p>
          </div>

          <div className="cashflow-card pengeluaran">
            <h3>Pengeluaran</h3>
            <h4>Rp 10.293.304</h4>
            <p>Total pengeluaran bulan ini</p>
          </div>

          <div className="cashflow-card saldo">
            <h3>Saldo Akhir</h3>
            <h4>Rp 194.362.052</h4>
            <p>Sisa kas yang tersedia</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Balance;
