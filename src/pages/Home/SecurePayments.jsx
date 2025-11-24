import React from "react";
import { Box, Card, Container, Typography,Grid } from "@mui/material";
import cash from "../../assets/logo/cash.png";
import card from "../../assets/logo/card.png";
import bal from "../../assets/logo/bal.png";

const PayIcon = ({ src, alt }) => (
  <Card sx={{ boxShadow: "none", bgcolor: "transparent", p: 4, width: 186.67, height: 216, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Box component="img" src={src} alt={alt} sx={{ width: 102, height: 102 }} />
  </Card>
);

export default function SecurePayments() {
  return (
   <Box
  sx={{
    display: "flex",
    flexDirection: {xs:"column",md:"row"},
    alignItems: "center",
    justifyContent: "flex-start",
    width: "auto",
    height: {xs:"auto",md:"316px"},
    pt: {xs:"30px",md:'90px'},
    gap: {xs:"10px",md:"80px"},
    backgroundColor: "#FFFFFF",
  }}
>
  {/* Left Text Section */}
  <Grid item xs={12} md={6}></Grid>
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      width: {xs:"250px",md:"auto"},
      maxWidth: "700px",
      textAlign: "left",
    }}
  >
    <Typography
      sx={{
        fontFamily: '"Be Vietnam Pro", sans-serif',
        fontWeight: 600,
        fontSize: {xs:"16px",md:"38px"},
        lineHeight: "150%",
        color: "#262626",
        letterSpacing: "0",
        textAlign: "left",
      }}
    >
      Secured Payments and Different Payment Methods
    </Typography>
  </Box>
  <Box sx={{display:'flex',flexFlow:'row',width:{xs:"330px",md:'500px'}, height:{xs:"150px",md:'216px'}, }}>

   
   <Card
  sx={{
    width: {xs:"186px",md:"186.67px"},
    height: {xs:"216px",md:"216px"},
    display: "flex",
    gap: "20px",
    p: {xs:"10px",md:"32px"},
    backgroundColor: "transparent", 
    boxShadow: "none", 
  }}
>
  <Box
    component="img"
    src={cash}
    alt="cash"
    sx={{
      width: {xs:"50px",md:"102px"},
      height: {xs:"50px",md:"102px"},
      gap: "10px",
      opacity: 1,
      p: "32px",
      boxShadow: "none",
      backgroundColor: "transparent",
    }}
  />
</Card>

  <Card
  sx={{
    width: "186.67px",
    height: "216px",
    display: "flex",
    gap: "20px",
   p: {xs:"10px",md:"32px"},
    backgroundColor: "transparent", 
    boxShadow: "none", 
  }}
>
  <Box
    component="img"
    src={card}
    alt="card"
    sx={{
      width: {xs:"50px",md:"102px"},
      height: {xs:"50px",md:"102px"},
      gap: "10px",
      opacity: 1,
      p: "32px",
      boxShadow: "none",
      backgroundColor: "transparent",
    }}
  />
</Card>

<Card
  sx={{
    width: "186.67px",
    height: "216px",
    display: "flex",
    gap: "20px",
    p: {xs:"10px",md:"32px"},
    backgroundColor: "transparent", 
    boxShadow: "none", 
  }}
>
  <Box
    component="img"
    src={bal}
    alt="bal"
    sx={{
      width: {xs:"50px",md:"102px"},
      height: {xs:"50px",md:"102px"},
      gap: "10px",
      opacity: 1,
      p: "32px",
      boxShadow: "none",
      backgroundColor: "transparent",
    }}
  />
</Card>
  </Box>
</Box>
  );
}
