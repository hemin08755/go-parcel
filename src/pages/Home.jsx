import React from "react";
import { Box } from "@mui/material";
import HeroSection from "./Home/HeroSection";
import WhyChoose from "./Home/WhyChoose";
import BecomeCourier from "./Home/BecomeCourier";
import SMEOffer from "./Home/SMEOffer";
import SecurePayments from "./Home/SecurePayments";
import Testimonials from "./Home/Testimonials";
import FAQSection from "./Home/FAQSection";
import DownloadApp from "../components/DownloadApp";

export default function Home() {
  return (
    <Box>
      <HeroSection />
      <WhyChoose />
       <BecomeCourier />
      <DownloadApp />
      <SMEOffer />
      <SecurePayments />
      <Testimonials />
      <FAQSection /> 
    </Box>
  );
}
