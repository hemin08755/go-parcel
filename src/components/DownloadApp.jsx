import React from "react";
import { Box, Container, Typography, Stack ,Grid} from "@mui/material";
import qr from "../assets/logo/qr.png";
import play from "../assets/logo/playstore.png";
import appstore from "../assets/logo/appstore.png";
import mobile from "../assets/logo/mobile.png"; 

export default function DownloadApp() {
  return (
      <Box
  sx={{
    width: "auto",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FCFC",
    py: 10,
    pl: {xs:"10px", md:"40px"},
    
  }}
>
  <Grid item xs={12} md={6}>
  <Box
    sx={{
      width: {xs:"auto",md:"1200px"},
      height: {xs:"50px",md:"300px"},
      backgroundColor: "#F9FCFC",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "relative",
      zIndex: 2,
    }}
  >
    {/* LEFT CONTENT */}
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: {xs:"auto",md:"726px"},
        height: {xs:"auto",md:"343px"},
        gap: "20px",
      }}
    >
      <Typography
        sx={{
          fontFamily: '"Be Vietnam Pro", sans-serif',
          fontWeight: 600,
          fontSize: {xs:"15px",md:"44px"},
          lineHeight: "120%",
          color: "#0C7362",
          textAlign:'left'
        }}
      >
        Download Go Parcel delivery <br /> app
      </Typography>

      <Typography
        sx={{
          fontFamily: '"Be Vietnam Pro", sans-serif',
          fontWeight: 400,
          fontSize: {xs:"10px",md:"18px"},
          lineHeight: "150%",
          color: "#4C4C4D",
          textAlign:'left'
        }}
      >
        Scan the QR code to download the Go Parcel app for android or iphone
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Box
          component="img"
          src={qr}
          alt="QR code"
          sx={{
            width: {xs:"50px",md:"150px"},
            height: {xs:"50px",md:"150px"},
            borderRadius: "8px",
            border: "1px solid #ddd",
          }}
        />
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Box
            component="img"
            src={play}
            alt="Google Play"
            sx={{ width: {xs:"50px",md:"140px"}, cursor: "pointer" }}
          />
          <Box
            component="img"
            src={appstore}
            alt="App Store"
            sx={{ width: {xs:"50px",md:"140px"}, cursor: "pointer" }}
          />
        </Box>
      </Box>
    </Box>

    {/* MOBILE IMAGE */}
    <Box
      component="img"
      src={mobile}
      alt="Mobile"
      sx={{
        width: {xs:"250px",md:"600px"},
        height: "auto",
        position: "absolute",
        right: {xs:"-20px",md:"-30px"},
        bottom: {xs:"-180px",md:"-300px"},
        zIndex: 3,
      }}
    />
  </Box>
  </Grid>
</Box>

  );
}
