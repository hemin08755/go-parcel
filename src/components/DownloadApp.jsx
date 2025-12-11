import React from "react";
import { Box, Container, Typography, Stack, Grid } from "@mui/material";
import qr from "../assets/logo/qr.png";
import play from "../assets/logo/playstore.png";
import appstore from "../assets/logo/appstore.png";
import mobile from "../assets/logo/mobile.png";

export default function DownloadApp() {
  return (
    <Container
      sx={{
        pt: { xs: 2, lg: 10, md: 26, sm: 10 },
        pb: { md: "40px", sm: "70px", lg: "0px" }
      }}>

      <Box
        sx={{
          width: "auto",
          display: "flex",
          justifyContent: { lg: "center", md: "left", xl: "center" },
          alignItems: "center",
          backgroundColor: "tranparent",
          py: { lg: 15, xs: 10, sm: 0, md: "30px" }


        }}
      >
        <Grid item xs={12} md={6} xl={12}>
          <Box
            sx={{
              width: { xs: "auto", sm: "640px", lg: "1200px", xl: "1500px" },
              height: { xs: "50px", sm: "100px", lg: "200px", xl: "200px" },
              backgroundColor: "transparent",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
              zIndex: 0,

            }}
          >

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: { xs: "auto", sm: "500px", md: "726px" },
                height: { xs: "auto", md: "343px" },
                gap: "20px",
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Be Vietnam Pro", sans-serif',
                  fontWeight: 600,
                  fontSize: { xs: "18px", lg: "44px", sm: "25px" },
                  lineHeight: "120%",
                  color: "#0C7362",
                  textAlign: 'left'
                }}
              >
                Download Go Parcel delivery <br /> app
              </Typography>

              <Typography
                sx={{
                  fontFamily: '"Be Vietnam Pro", sans-serif',
                  fontWeight: 400,
                  fontSize: { xs: "12px", md: "18px", sm: "15px" },
                  lineHeight: "150%",
                  color: "#4C4C4D",
                  textAlign: 'left'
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
                    width: { xs: "50px", md: "150px", sm: "90px" },
                    height: { xs: "50px", md: "150px", sm: "90px" },
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                  }}
                />
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: "10px" }}
                >
                  <a
                    href="https://play.google.com/store"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Box
                      component="img"
                      src={play}
                      alt="Google Play"
                      sx={{
                        width: { xs: "50px", md: "140px" },
                        cursor: "pointer",
                      }}
                    />
                  </a>

                  <a
                    href="https://www.apple.com/in/app-store/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Box
                      component="img"
                      src={appstore}
                      alt="App Store"
                      sx={{
                        width: { xs: "50px", md: "140px" },
                        cursor: "pointer",
                      }}
                    />
                  </a>
                </Box>
              </Box>
            </Box>

            {/* MOBILE IMAGE */}
            <Box
              component="img"
              src={mobile}
              alt="Mobile"
              sx={{
                width: { xs: "250px", sm: "410px", md: "600px", lg: "700px" },
                height: "auto",
                position: "absolute",
                right: { xs: "-15px", lg: "-30px", md: "-360px", sm: "-100px" },
                bottom: { xs: "-180px", md: "-270px", sm: "-210px", lg: "-350px" },
                zIndex: 3,
              }}
            />
          </Box>
        </Grid>
      </Box>
    </Container>

  );
}