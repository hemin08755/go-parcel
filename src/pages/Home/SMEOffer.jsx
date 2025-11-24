import React from "react";
import { Box, Button, Container, Typography,Grid } from "@mui/material";
import Vector from "../../assets/logo/Vector.png";
import star from "../../assets/logo/star.png";

export default function SMEOffer() {
  return (
   <Box
  sx={{
    width: {xs:"auto",md:"1340px"},
    backgroundColor: "#000",
    pt: {xs:"30px",md:"100px"}, 
    pb: {xs:"30px",md:"100px"},
    display: "flex",
    justifyContent: "left",
    position: "relative",
    overflow: "visible",
    zIndex: 7,
 
  }}
>
  <Grid>
   <Container
    sx={{
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      justifyContent: "space-between",
      alignItems: "center",
      maxWidth: {xs:"auto",md:"1280px"},
      textAlign: "left",
    }}
  >
     <Box
        component="img"
        src={Vector}
        alt="vector"
        sx={{
          
          position: "absolute",
          left: {xs:"-10px",md:"-30px"},
          paddingBottom:{xs:"50px",md:'100px'},
          bottom: "0",
          width: {xs:"50px",md:"119.4px"},
          height: {xs:"50px",md:"119.4px"},
          opacity:'0.9',
          zIndex: 1,

        }}
      />
       <Box
        component="img"
        src={Vector}
        alt="vector"
        sx={{
          
          position: "absolute",
          left: {xs:"-10px",md:"-30px"},
           paddingBottom:{xs:"30px",md:'50px'},
        paddingLeft:{xs:"250px",md:'800px'},
          bottom: "0",
          width: {xs:"50px",md:"119.4px"},
          height:{xs:"50px",md:"119.4px"},
          opacity:'0.8',
          zIndex: 1,
        }}
      />

      <Box
        component="img"
        src={Vector}
        alt="vector"
        sx={{
          
          position: "absolute",
          left: {xs:"-10px",md:"-30px"},
            paddingBottom:{xs:"160px",md:'300px'},
        paddingLeft:{xs:"230px",md:'750px'},
          bottom: "0",
          width: {xs:"50px",md:"119.4px"},
          height:{xs:"50px",md:"119.4px"},
          opacity:'0.8',
          zIndex: 1,

        }}
      />

    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width:{xs:"260px",md:"auto"},
        gap: "30px",
        maxWidth: "900px",
        alignItems: { xs: "left", md: "flex-start" },
      }}
    >
      <Typography
        sx={{
          fontFamily: '"Be Vietnam Pro", sans-serif',
          fontWeight: 600,
          fontSize: { xs: "16px", md: "48px" },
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
          fontSize: { xs: "10px", md: "18px" },
          lineHeight: "150%",
          color: "#D1D1D1",
          maxWidth: "955px",
        }}
      >
        A dedicated support team and discounted corporate rates are at your
        disposal when you partner with Go Parcel, helping your SME or
        E-commerce business flourish, thanks to our unparalleled efficiency in
        express logistics!
      </Typography>

      <Button
        sx={{
          width: { xs: "120px", md: "310px" },
          height: { xs: "30px", md: "65px" },
          borderRadius: {xs:"4px",md:"8px"},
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
   

    {/* STAR */}
    <Box
      component="img"
      src={star}
      alt="Star"
      sx={{
        width: { xs: "40px", sm: "130px", md: "160px" },
        height: "auto",
        mt: { xs: 5, md: 0 },
        position:{xs:"absolute" , md:"absolute"},
        right:{xs:"5px",md:"270px"},
        bottom:{xs:"100px",md:"160px"},
      }}
    />
    
  </Container>
  </Grid>
</Box>
  );
}
