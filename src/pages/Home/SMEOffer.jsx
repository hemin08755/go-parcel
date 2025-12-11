import React from "react";
import { Box, Button, Container, Typography, Grid } from "@mui/material";
import Vector from "../../assets/logo/Vector.png";
import star from "../../assets/logo/star.png";

export default function SMEOffer() {
  return (
    <Box
      sx={{
        width: "100%",
        height:'170px',
        backgroundColor: "#000",
        pt: { xs: "30px", md: "100px" },
        pb: { xs: "30px", md: "100px" },
        display: "flex",
        justifyContent: "center", 
        position: "relative",
        overflow: "visible",
        zIndex: 7,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          textAlign: "left",
        }}
      >
       
        <Box
          component="img"
          src={Vector}
          alt="vector"
          sx={{
            position: "absolute",
            left: { xs: "-10px", md: "-30px" },
            paddingBottom: { xs: "50px", md: "100px" },
            bottom: "0",
            width: { xs: "50px", md: "119.4px" },
            height: { xs: "50px", md: "119.4px" },
            opacity: "0.9",
            zIndex: 1,
          }}
        />
        <Box
          component="img"
          src={Vector}
          alt="vector"
          sx={{
            position: "absolute",
            left: { xs: "-10px", md: "-30px" },
            paddingBottom: { xs: "30px", md: "50px" },
            paddingLeft: { xs: "250px", md: "800px" },
            bottom: "0",
            width: { xs: "50px", md: "119.4px" },
            height: { xs: "50px", md: "119.4px" },
            opacity: "0.8",
            zIndex: 1,
          }}
        />
        <Box
          component="img"
          src={Vector}
          alt="vector"
          sx={{
            position: "absolute",
            left: { xs: "-10px", lg: "-30px" },
            paddingBottom: { xs: "160px", lg: "300px" },
            paddingLeft: { xs: "230px", lg: "750px" },
            bottom: "0",
            width: { xs: "50px", lg: "119.4px" },
            height: { xs: "50px", lg: "119.4px" },
            opacity: "0.8",
            zIndex: 1,
          }}
        />

        {/* MAIN CONTENT IN GRID */}
        <Grid
          container
          justifyContent="flex"
          alignItems="center"
          spacing={2}
        >
          {/* LEFT: HEADING + TEXT + BUTTON */}
          <Grid item xs={12} md={8}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: { xs: "auto", md: "auto" ,sm:'600px'},
                gap: "30px",
                maxWidth: "900px",
                alignItems: { xs: "flex-start", md: "flex-start" },
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Be Vietnam Pro", sans-serif',
                  fontWeight: 600,
                  fontSize: { xs: "16px", md: "48px",sm:'25px' },
                  lineHeight: "120%",
                  color: "#FFF",
                }}
              >
                Special Offer for SMEs!
              </Typography>

              <Typography
                sx={{
                  fontFamily: '"Be Vietnam Pro", sans-serif',
                  fontWeight: 400,
                  fontSize: { xs: "10px", md: "18px" ,sm:'13px'},
                  lineHeight: "150%",
                  color: "#D1D1D1",
                  maxWidth: "955px",
                }}
              >
                A dedicated support team and discounted corporate rates are at
                your disposal when you partner with Go Parcel, helping your SME
                or E-commerce business flourish, thanks to our unparalleled
                efficiency in express logistics!
              </Typography>

              <Button
                sx={{
                  width: { xs: "120px", md: "310px" },
                  height: { xs: "30px", md: "65px" },
                  borderRadius: { xs: "4px", md: "8px" },
                  backgroundColor: "#E0C67C",
                  "&:hover": { backgroundColor: "#E0C67C" },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "10px", md: "20px" },
                    lineHeight: "150%",
                    color: "#000",
                  }}
                >
                  Check SME offer
                </Typography>
              </Button>
            </Box>
          </Grid>

          {/* RIGHT: STAR */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "flex-start", md: "flex-end" },
                alignItems: "center",
                height: "100%",
                mt: { xs: 4, md: 0 },
              }}
            >
              <Box
                component="img"
                src={star}
                alt="Star"
                sx={{
                  width: { xs: "40px", sm: "120px", lg: "150px" ,sm:'70px',md:'100px'},
                  height: "auto",
                  position:{xs:"absolute",sm:"relative",md:"none"},
                  right:{xs:"4px",sm:"4px",md:"-880px",lg:'-150px'},
                  top:{xs:'80px',sm:'10px',md:'-250px',lg:'-15px'}
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
