import React from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Grid
} from "@mui/material";

import delivery from "../../assets/images/Container.png";
import box from "../../assets/logo/logo3.png";
import flag from "../../assets/logo/flag.png";
import bg from "../../assets/images/bg.png";

const HeroSection = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexFlow: "column",
          width: {xs:"auto",md:"1340px"},
          height: "auto",
          pt: {xs:"50px",md:"100px"},
          bgcolor: "#FFFFFF",
          backgroundImage: `url(${bg})`,
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* TOP CONTAINER */}
        <Container
          sx={{
            display: "flex",
            flexFlow: "column",
          }}
        >
          <Box
            sx={{
              pl: {xs:"auto",md:"250px"},
              pb: {xs:"20px",md:"40px"},
            }}
          >
            <Box
              sx={{
                bgcolor: "#E7F1EF",
                display: "flex",
                flexFlow: "row",
                width: {xs:"auto",md:"579px"},
                height: {xs:"auto",md:"78px"},
                borderRadius: {xs:"4px",md:"8px"},
                pt:{xs:"5px",md:"12px"},
                pr:{xs:"10px",md:"24px"},
                pb:{xs:"5px",md:"12px"},
                pl:{xs:"auto",md:"12px"},
                gap: "10px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                component="img"
                src={box}
                alt="email logo"
                sx={{
                  width: {xs:"24px",md:"48px"},
                  height: {xs:"24px",md:"48px"},
                  borderRadius: "6px",
                  gap: "10px",
                  padding: "12px",
                }}
              />
              <Typography
                sx={{
                  font: "Be Vietnam Pro",
                  fontWeight: "600",
                  fontStyle: "SemiBold",
                  fontSize: {xs:"15px",md:"38px"},
                }}
              >
                <span style={{ color: "#3D8F81" }}>Unlock </span>Your
                <span style={{ color: "#3D8F81" }}> Go</span> delivery
              </Typography>
              <Box
                component="img"
                src={box}
                alt="email logo"
                sx={{
                  width: {xs:"24px",md:"48px"},
                  height: {xs:"24px",md:"48px"},
                  borderRadius: "6px",
                  gap: "10px",
                }}
              />
            </Box>
          </Box>

          <Box sx={{ pl: {xs:"0",md:"30px"} }}>
            <Box
              sx={{
                width: {xs:"auto",md:"1064px"},
                height: {xs:"auto",md:"230px"},
                gap: {xs:"auto",md:"40px"},
                display: "flex",
                flexFlow: "column",
              }}
            >
              <Box sx={{ width: {xs:"auto",md:"1060px"}, height: {xs:"auto",md:"60px"} }}>
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: "450",
                    fontStyle: "Medium",
                    fontSize: {xs:"12px",md:"40px"},
                    lineHeight: "150%",
                    textAlign: "center",
                    gap: "10px",
                    color: "#262626",
                  }}
                >
                  Business delivery you can trust in Nigeria
                  <Box
                    component="img"
                    src={flag}
                    alt="logo"
                    sx={{
                      width: {xs:"16px",md:"38px"},
                      height:  {xs:"16px",md:"38px"},
                      borderRadius: {xs:"3px",md:"6px"},
                      gap: "20px",
                      pl: "10px",
                    }}
                  />
                </Typography>
              </Box>

              {/* STATS */}
<Box
  sx={{
    height: { md: "130px" },
    pl: { xs: 0, md: "20px" },
    mt: { xs: "20px", md: "0" },
  }}
>
  <Grid
    container
    justifyContent="center"
    alignItems="center"
    spacing={4}
    sx={{ mb: "50px" }}
  >
    {/* 1st item */}
    <Grid item xs={12} md="auto">
      <Box sx={{ textAlign: "center" }}>
        <Typography
          sx={{
            fontSize: { xs: "20px", md: "36px" },
            fontWeight: 700,
            color: "#0C7362",
            mb: "6px",
          }}
        >
          2 min
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "12px", md: "16px" },
            color: "#3D8F81",
            fontWeight: 400,
          }}
        >
          average courier assignment time
        </Typography>
      </Box>
    </Grid>

    {/* Divider */}
    <Grid
      item
      sx={{ display: { xs: "none", md: "flex" } }}
    >
      <Box
        sx={{
          width: "1px",
          height: "120px",
          bgcolor: "#0C7362",
        }}
      />
    </Grid>

    {/* 2nd item */}
    <Grid item xs={12} md="auto">
      <Box sx={{ textAlign: "center" }}>
        <Typography
          sx={{
            fontSize: { xs: "20px", md: "36px" },
            fontWeight: 700,
            color: "#0C7362",
            mb: "6px",
          }}
        >
          6.5 min
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "12px", md: "16px" },
            color: "#3D8F81",
            fontWeight: 400,
          }}
        >
          average delivery time
        </Typography>
      </Box>
    </Grid>

    {/* Divider */}
    <Grid
      item
      sx={{ display: { xs: "none", md: "flex" } }}
    >
      <Box
        sx={{
          width: "1px",
          height: "120px",
          bgcolor: "#0C7362",
        }}
      />
    </Grid>

    {/* 3rd item */}
    <Grid item xs={12} md="auto">
      <Box sx={{ textAlign: "center" }}>
        <Typography
          sx={{
            fontSize: { xs: "20px", md: "36px" },
            fontWeight: 700,
            color: "#0C7362",
            mb: "6px",
          }}
        >
          700K+
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "12px", md: "16px" },
            color: "#3D8F81",
            fontWeight: 400,
          }}
        >
          monthly deliveries
        </Typography>
      </Box>
    </Grid>
  </Grid>
</Box>

            </Box>
          </Box>
        </Container>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pt: {xs:"auto",md:"50px"},
          }}
        >
          <Button
            sx={{
              width: {xs:"150px",md:"210px"},
              height: {xs:"20px",md:"45px"},
              pt: "12px",
              pr: {xs:"12px",md:"24px"},
              pb: "12px",
              pl: {xs:"12px",md:"24px"},
              gap: "8px",
              borderRadius: "6px",
              bgcolor: "#3D8F81",
            }}
          >
            <Typography
              sx={{
                font: "Be Vietnam Pro",
                fontWeight: 600,
                fontStyle: "normal",
                fontSize: {xs:"10px",md:"14px"},
                lineHeight: "150%",
                color: "#FFFFFF",
              }}
            >
              Start Shipping Today
            </Typography>
          </Button>
        </Box>

        <Box sx={{ pl:{xs:"auto",md: "25px"}, pt: {xs:"auto",md:"50px"} }}>
          <Box
            sx={{
              width: {xs:"auto",md:"1288px"},
              height: {xs:"auto",md:"724px"},
              mt: "40px",
              border: "2px solid #e0e0e0",
              borderRadius: {xs:"8px",md:"12px"},
              overflow: "hidden",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src={delivery}
              alt="Delivery Team"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default HeroSection;   