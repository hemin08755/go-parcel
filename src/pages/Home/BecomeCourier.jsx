import React from "react";
import { Box, Button, Container, Typography,Grid} from "@mui/material";
import bg from "../../assets/images/bg.png";
import courier from "../../assets/logo/logo2.png";
import abstract from "../../assets/logo/Abstract.png"

export default function BecomeCourier() {
  return (
   
<>
{/*  */}
<Grid item xs={12} md={6}>
<Box
  sx={{
    position: "relative",
    width: {xs:"auto",md:"100%"},
    height: {xs:"180px",md:"381px"},
    backgroundColor: "#3D8F81",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    pt:{xs:"20px",md:"0"}
  }}
>

  <Box
    component="img"
    src={abstract}
    alt="abstract background"
    sx={{
      position: "absolute",
      left: "55%",        
      top: "50%",
      transform: "translate(-50%, -50%)",
      width: {xs:"150px",md:"380px"},
      opacity: 0.9,
      zIndex: 0,
    }}
  />

  {/* Courier Image */}
  <Box
    component="img"
    src={courier}
    alt="courier on scooter"
    sx={{
      position: "absolute",
      right: {xs:"0",md:"40px"},
      bottom: "0",
      width:{xs:"90px", md:"360px"},
      height: "auto",
      zIndex: 1,
    }}
  />

  {/* Content Container */}
  <Container
    sx={{
      position: "relative",
      zIndex: 5,
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      Width: "00px",
      color: "#FFFFFF",
    }}
  >
    <Typography
      variant="h4"
      sx={{
        textAlign: "left",
        fontFamily: '"Be Vietnam Pro", sans-serif',
        fontWeight: 600,
        fontSize: {xs:"16px",md:"48px"},
        lineHeight: "120%",
      }}
    >
      Become a courier
    </Typography>

    <Typography
      sx={{
        textAlign: "left",
        fontFamily: '"Be Vietnam Pro", sans-serif',
        fontWeight: 400,
        fontSize: {xs:"10px",md:"18px"},
        lineHeight: "150%",
        color: "#F7F7F7",
        maxWidth: "950px",
      }}
    >
      We are continually expanding and looking to partner with dedicated delivery drivers.
      Be a part of a team that values your commitment and hard work while providing you
      with opportunities to grow professionally.
    </Typography>
<Grid item xs={12} md={6}>
    <Button
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: {xs:"70px",md:"191px"},
        height: {xs:"auto",md:"69px"},
        borderRadius: {xs:"4px",md:"8px"},
        mt: "8px",
        backgroundColor: "#FFFFFF",
        color: "#3D8F81",
        textTransform: "none",
        whiteSpace: "nowrap",
        "&:hover": {
          backgroundColor: "#FFFFFF",
        },
      }}
    >
      <Typography
        sx={{
          fontFamily: '"Be Vietnam Pro", sans-serif',
          fontWeight: 600,
          fontSize: {xs:"12px",md:"22px"},
          lineHeight: "150%",
        }}
      >
        I’m in!
      </Typography>
    </Button>
    </Grid>
  </Container>
</Box>
</Grid>
</>
  )}

