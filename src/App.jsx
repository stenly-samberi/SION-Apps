import { Routes, Route } from "react-router-dom";

import Homepage from "./pages/Homepage/Homepage.jsx";
import Navbar from "./components/Organisms/Navbar/Navbar.jsx";
import Footer from "./components/Organisms/Footer/Footer.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
