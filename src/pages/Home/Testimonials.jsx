import React from "react";
import { Avatar, Box, Card, Container, Typography, Button } from "@mui/material";
import icon5 from "../../assets/logo/icon5.png";
import icon6 from "../../assets/logo/icon6.png";
import icon7 from "../../assets/logo/icon7.png";

export default function Testimonials() {
  return (
   
      <Box  sx={{
    width: "1300px",
    height: "600px",
    pt: "100px", 
    pb: "100px", 
    gap: "60px",
    transform: "rotate(0deg)", 
    opacity: 1,
    backgroundColor:'#FFFFFF'
    ,mx:'0',
  }}
>

  <Container  sx={{
    display:'flex',
    flexFlow:'row',
    width: "1280px",
    height: "109px",

    transform: "rotate(0deg)",
    opacity: 1,
    
  }}>
    <Box >
  <Typography  sx={{
    fontFamily: "Be Vietnam Pro, sans-serif",
    fontWeight: 600,
    fontStyle: "normal", 
    fontSize: "38px",
    lineHeight: "150%",
    letterSpacing: "0",
    textAlign:'left'
  }}>Our Testimonials</Typography>

  <Typography sx={{fontFamily: "Be Vietnam Pro, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
    textAlign:'left',
    fontSize: "16px",
    lineHeight: "150%",
    letterSpacing: "0",}}>
      Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh<br></br> et. Ac cum eget habitasse in velit fringilla feugiat senectus in.

  </Typography>

  </Box>
  <Box sx={{display:'flex', 
  justifyContent:'right',
  alignItems:'flex-end',
  boxSizing:'border-box',
  pl:'160px'
  }}>

  <Button sx={{
    width: "100px",
    height: "45px",
   backgroundColor:'#3D8F81',
   p:'12px 16px 12px 16px',
    gap: "8px",
    transform: "rotate(0deg)",
    opacity: 1,
    borderRadius: "6px",
  
   
  }}>
    <Typography sx={{
    fontFamily: "Be Vietnam Pro, sans-serif",
    fontWeight: 500,
    fontStyle: "normal",
    fontSize: "14px",
    lineHeight: "150%",
    letterSpacing: "0",
    color:'#FFFFFF',
    textAlign: "center",}}>View All</Typography>

  </Button>
  </Box>
  </Container>

  {/* Testimonial Cards Section */}
<Box
  sx={{
    pt: "100px",
    pl:'40px',
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  }}
>
  <Box
    sx={{
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      width: "1280px",
      gap: "20px",
    }}
  >
    {/* CARD 1 */}
    <Card
      sx={{
        width: "400px",
        height: "200px",
        borderRadius: "10px",
        backgroundColor: "#E7F1EF",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: "40px",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Be Vietnam Pro, sans-serif",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "150%",
          color: "#4C4C4D",
          textAlign: "left",
        }}
      >
        "I recently used the parcel delivery app and I must say, it exceeded my
        expectations! The delivery was prompt and the tracking feature was
        incredibly helpful. I highly recommend it to anyone needing reliable
        delivery services!"
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", pt: "10px" }}>
        <Avatar
          src={icon5}
          sx={{
            width: "45px",
            height: "45px",
            borderRadius: "5px",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Be Vietnam Pro, sans-serif",
            fontWeight: 600,
            fontSize: "16px",
            color: "#000000",
          }}
        >
          Kurt Bates
        </Typography>
      </Box>
    </Card>

    {/* CARD 2 */}
    <Card
      sx={{
        width: "400px",
        height: "200px",
        borderRadius: "10px",
        backgroundColor: "#E7F1EF",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: "40px",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Be Vietnam Pro, sans-serif",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "150%",
          color: "#4C4C4D",
          textAlign: "left",
        }}
      >
        "This app made sending my packages a breeze! The interface is
        user-friendly, and I loved how I could track my parcel in real-time.
        Definitely a game changer for my shipping needs!"
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", pt: "10px" }}>
        <Avatar
          src={icon6}
          sx={{
            width: "45px",
            height: "45px",
            borderRadius: "5px",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Be Vietnam Pro, sans-serif",
            fontWeight: 600,
            fontSize: "16px",
            color: "#000000",
          }}
        >
          Rhonda Rhodes
        </Typography>
      </Box>
    </Card>

    {/* CARD 3 */}
    <Card
      sx={{
        width: "400px",
        height: "200px",
        borderRadius: "10px",
        backgroundColor: "#E7F1EF",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: "40px",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Be Vietnam Pro, sans-serif",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "150%",
          color: "#4C4C4D",
          textAlign: "left",
        }}
      >
        "I had a fantastic experience with this delivery app. My package arrived
        on time and in perfect condition. The customer service was also
        top-notch. I’ll be using it again for sure!"
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", pt: "10px" }}>
        <Avatar
          src={icon7}
          sx={{
            width: "45px",
            height: "45px",
            borderRadius: "5px",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Be Vietnam Pro, sans-serif",
            fontWeight: 600,
            fontSize: "16px",
            color: "#000000",
          }}
        >
          Jerry Helfer
        </Typography>
      </Box>
    </Card>
  </Box>
</Box>
    </Box>
  );
}
