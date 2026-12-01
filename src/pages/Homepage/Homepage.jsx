import React from "react";
import Hero from "../../components/Organisms/Beranda/Hero.jsx";
import Whyus from "../../components/Organisms/Beranda/Whyus.jsx";
import Vision from "../../components/Organisms/Beranda/Vision.jsx";
import Wording from "../../components/Organisms/Beranda/Wording.jsx";
import Balance from "../../components/Organisms/Beranda/Balance.jsx";

const Homepage = () => {
  return (
    <div>
      <Hero />
      <Wording />
      <Vision />
      <Balance />
      <Whyus />
    </div>
  );
};

export default Homepage;
