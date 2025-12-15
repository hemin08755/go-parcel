import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import Vector from "../../assets/logo/Vector.png";
import star from "../../assets/logo/star.png";

export default function SMEOffer() {
  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#000",
        pt: { xs: "40px", md: "80px" },
        pb: { xs: "40px", md: "80px" },
        display: "flex",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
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
        {/* BACKGROUND VECTORS */}
        <Box
          component="img"
          src={Vector}
          alt="vector"
          sx={{
            position: "absolute",
            left: { xs: "-10px", md: "-30px" },
            bottom: 0,
            width: { xs: "40px", md: "90px" },
            height: { xs: "40px", md: "90px" },
            opacity: 0.9,
            zIndex: 1,
          }}
        />
        <Box
          component="img"
          src={Vector}
          alt="vector"
          sx={{
            position: "absolute",
            right: { xs: "-10px", md: "-30px" },
            bottom: { xs: "10px", md: "20px" },
            width: { xs: "40px", md: "90px" },
            height: { xs: "40px", md: "90px" },
            opacity: 0.8,
            zIndex: 1,
          }}
        />
        <Box
          component="img"
          src={Vector}
          alt="vector"
          sx={{
            position: "absolute",
            right: { xs: "40px", lg: "120px" },
            top: { xs: "-10px", lg: "-30px" },
            width: { xs: "40px", lg: "90px" },
            height: { xs: "40px", lg: "90px" },
            opacity: 0.8,
            zIndex: 1,
          }}
        />

        {/* MAIN CONTENT IN GRID */}
        <Grid
          container
          spacing={2}
          alignItems="center"
        >
          {/* LEFT: HEADING + TEXT + BUTTON */}
          <Grid size={{ xs: 12, md: 12 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                gap: { xs: "16px", md: "24px" },
                maxWidth: { xs: "100%", md: "900px" },
                alignItems: "flex-start",
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Be Vietnam Pro", sans-serif',
                  fontWeight: 600,
                  fontSize: { xs: "20px", sm: "28px", md: "40px", lg: "48px" },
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
                  fontSize: { xs: "12px", sm: "14px", md: "18px" },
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
                  mt: { xs: 1, md: 2 },
                  width: { xs: "140px", sm: "160px", md: "220px" },
                  height: { xs: "34px", sm: "38px", md: "48px" },
                  borderRadius: { xs: "4px", md: "8px" },
                  backgroundColor: "#E0C67C",
                  "&:hover": { backgroundColor: "#E0C67C" },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "11px", sm: "12px", md: "18px" },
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
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "flex-start", md: "flex-end" },
                alignItems: "center",
                mt: { xs: 3, md: 0 },
              }}
            >
              <Box
                component="img"
                src={star}
                alt="Star"
                sx={{
                  width: {
                    xs: "60px",
                    sm: "80px",
                    md: "120px",
                    lg: "140px",
                  },
                  height: "auto",
                  position: { xs: "absolute", sm: "absolute", md: "absolute" },
                  right: {
                    xs: "4px",
                    sm: "4px",
                    md: "4px",
                    lg: "4px",
                  },
                  top: { xs: "130px", sm: "110px", md: "150px", lg: "140px" },
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
