import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home";
import Footer from "./components/Footer.jsx"

function App() {
  return (
    <Router>
      {/* 🔹 Top Banner */}
      <Box
        sx={{
          backgroundColor: "#3D8F81",
          color: "#FFFFFF",
          textAlign: "center",
          py: "8px",
          fontSize: "14px",
          fontWeight: 400,
          letterSpacing: "0.3px",
          fontFamily: "Be Vietnam Pro",
        }}
      >
        Free delivery ✨ On your first order
      </Box>

      {/* 🔹 Navbar Component */}
      <Navbar />

      {/* 🔹 Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />

      </Routes>
      <Footer></Footer>
    </Router>
  );
}

export default App;
