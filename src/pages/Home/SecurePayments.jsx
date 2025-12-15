import React from "react";
import { Box, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import cash from "../../assets/logo/cash.png";
import card from "../../assets/logo/card.png";
import bal from "../../assets/logo/bal.png";

const PayMethod = ({ src, alt, label }) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 1,
    }}
  >
    <Box
      component="img"
      src={src}
      alt={alt}
      sx={{
        width: { xs: 50, md: 100 },
        height: { xs: 50, md: 100 },
      }}
    />

    <Typography
      sx={{
        fontFamily: '"Be Vietnam Pro", sans-serif',
        fontWeight: 500,
        fontSize: { xs: "12px", md: "14px" },
        color: "#262626",
        textAlign: "center",
      }}
    >
      {label}
    </Typography>
  </Box>
);

export default function SecurePayments() {
  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        pt: { xs: "30px", md: "90px" },
        pb: { xs: "30px", md: "60px" },
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={4}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid size={{ xs: 12, md: "auto", sm: "auto" }}>
            <Typography
              sx={{
                fontFamily: '"Be Vietnam Pro", sans-serif',
                fontWeight: 600,
                fontSize: { xs: "20px", md: "36px" },
                lineHeight: "140%",
                color: "#262626",
              }}
            >
              Secured Payments and
              <br />
              Different Payment methods
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: "auto", sm: "auto" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "left", md: "flex-end" },
                gap: { xs: 4, md: 4, lg: 8 },
              }}
            >
              <PayMethod src={cash} alt="Cash" label="Cash" />
              <PayMethod src={card} alt="Card" label="Card" />
              <PayMethod src={bal} alt="Balance" label="Balance" />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}