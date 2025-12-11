import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home";
import Footer from "./components/Footer.jsx"
import BecomeADriver from "./pages/BecomeADriver.jsx";
import Aboutus from "./pages/Aboutus.jsx";
import Career from "./pages/Career.jsx";
import Contactus from "./pages/Contactus.jsx";
import arrow1 from "./assets/logo/arrow1.png";
import SignUp from "./pages/SignUp.jsx";
import Login from "./pages/Login.jsx";


function App() {
  return (
    <Router>
      {/* 🔹 Top Banner */}
      <Box
        sx={{
          backgroundColor: "#3D8F81",
          color: "#FFFFFF",
          py: "8px",
          fontSize: "14px",
          fontWeight: 400,
          letterSpacing: "0.3px",
          fontFamily: "Be Vietnam Pro",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,  // spacing between icon - text - icon
        }}
      >


        {/* Banner Text */}
        Free delivery ✨ On your first order

        {/* Right Arrow */}
        <Box
          component="img"
          src={arrow1}
          alt="arrow"
          sx={{
            width: "15px",
            height: "14px",

          }}
        />
      </Box>


      {/* 🔹 Navbar Component */}
      <Navbar />

      {/* 🔹 Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/career" element={<Career />} />
        <Route path="/contactus" element={<Contactus />} />
        <Route path="/BecomeADriver" element={<BecomeADriver />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer></Footer>
    </Router>
  );
}

export default App;
