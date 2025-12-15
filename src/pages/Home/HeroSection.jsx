import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";

import box from "../../assets/logo/logo3.png";
import flag from "../../assets/logo/flag.png";
import bg from "../../assets/images/bg.png";
import logo4 from "../../assets/logo/logo4.png";
import abstract from "../../assets/images/abstract.png";
import bmw from "../../assets/video/bmw.mp4";

const HeroSection = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexFlow: "column",
          width: { xs: "100%", md: "100%", sm: "100%", lg: "100%" },
          height: "auto",
          pt: { xs: "50px", md: "100px" },
          backgroundImage: `
    linear-gradient(360deg, #FAFDF2 0%, rgba(250, 253, 242, 0) 100%),
    url(${bg})
  `,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container
          sx={{
            display: "flex",
            flexFlow: "column",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              pb: "50px",
            }}
          >
            <Box
              component="img"
              src={abstract}
              alt="abstract"
              sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                right: { lg: 350, md: 150, xl: 920 },
                top: 170,
                width: 50,
                height: "auto",
              }}
            />
            <Box
              sx={{
                bgcolor: "#E7F1EF",
                display: "flex",
                flexFlow: "row",
                width: { xs: "auto", lg: "590px", md: "590px" },
                height: { xs: "auto", lg: "78px", md: "78px" },
                borderRadius: { xs: "4px", md: "8px" },
                pt: { xs: "5px", md: "12px" },
                pr: { xs: "10px", md: "24px" },
                pb: { xs: "5px", md: "12px" },
                pl: { xs: "auto", md: "12px" },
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
                  width: { xs: "24px", md: "48px" },
                  height: { xs: "24px", md: "48px" },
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
                  fontSize: {
                    xs: "15px",
                    lg: "38px",
                    sm: "25px",
                    md: "38px",
                  },
                }}
              >
                <span style={{ color: "#3D8F81" }}>Unlock </span>Your
                <span style={{ color: "#3D8F81" }}> Go</span> delivery
              </Typography>
              <Box
                component="img"
                src={logo4}
                alt="email logo"
                sx={{
                  width: { xs: "24px", md: "48px" },
                  height: { xs: "24px", md: "48px" },
                  borderRadius: "6px",
                  gap: "10px",
                }}
              />
            </Box>
          </Box>

          <Box sx={{ pl: { xs: "0", md: "30px" } }}>
            <Box
              sx={{
                width: { xs: "auto", lg: "1064px", md: "auto" },
                height: { xs: "auto", md: "230px" },
                gap: { xs: "auto", md: "50px" },
                display: "flex",
                flexFlow: "column",
              }}
            >
              <Box
                sx={{
                  width: { xs: "auto", lg: "1060px" },
                  height: { xs: "auto", md: "60px" },
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: "450",
                    fontStyle: "Medium",
                    fontSize: {
                      xs: "12px",
                      lg: "40px",
                      sm: "25px",
                      md: "40px",
                    },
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
                      width: { xs: "16px", md: "38px", sm: "25px" },
                      height: { xs: "16px", md: "38px", sm: "20px" },
                      borderRadius: { xs: "3px", md: "6px" },
                      gap: "50px",
                      pl: "10px",
                    }}
                  />
                </Typography>
              </Box>

              <Box
                sx={{
                  pr: { xs: 0, md: "90px" },
                  mt: { xs: "20px", md: "0" },
                }}
              >
                <Grid
                  container
                  justifyContent="center"
                  alignItems="center"
                  spacing={4}
                  sx={{
                    mb: "50px",
                    gap: { xs: "50px", md: "80px", sm: "50px" },
                  }}
                >
                  {/* 1st item */}
                  <Grid size={{ xs: 12, md: "auto", sm: "auto" }}>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "20px",
                            md: "36px",
                            sm: "25px",
                          },
                          fontWeight: 700,
                          color: "#0C7362",
                          mb: "8px",
                        }}
                      >
                        2 min
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "12px",
                            md: "16px",
                            sm: "13px",
                          },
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
                    sx={{ display: { xs: "none", md: "flex", sm: "flex" } }}
                  >
                    <Box
                      sx={{
                        width: "1px",
                        height: "120px",
                        bgcolor: "#0C7362",
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: "auto", sm: "auto" }}>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "20px",
                            md: "36px",
                            sm: "25px",
                          },
                          fontWeight: 700,
                          color: "#0C7362",
                          mb: "6px",
                        }}
                      >
                        6.5 min
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "12px",
                            md: "16px",
                            sm: "13px",
                          },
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
                    sx={{ display: { xs: "none", md: "flex", sm: "flex" } }}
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
                  <Grid size={{ xs: 12, md: "auto", sm: "auto" }}>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "20px",
                            md: "36px",
                            sm: "25px",
                          },
                          fontWeight: 700,
                          color: "#0C7362",
                          mb: "6px",
                        }}
                      >
                        700K+
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "12px",
                            md: "16px",
                            sm: "13px",
                          },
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
            pt: { xs: "auto", md: "50px" },
          }}
        >
          <Button
            sx={{
              width: { xs: "150px", md: "220px", sm: "220px" },
              height: { xs: "20px", md: "45px", sm: "45px" },
              pt: "12px",
              pr: { xs: "12px", md: "24px" },
              pb: "12px",
              pl: { xs: "12px", md: "24px" },
              gap: "9px",
              borderRadius: "6px",
              bgcolor: "#3D8F81",
            }}
          >
            <Typography
              sx={{
                font: "Be Vietnam Pro",
                fontWeight: 600,
                fontStyle: "normal",
                fontSize: { xs: "10px", md: "14px", sm: "14px" },
                lineHeight: "150%",
                color: "#FFFFFF",
              }}
            >
              Start Shipping Today
            </Typography>
          </Button>
        </Box>

        <Grid container justifyContent="center" sx={{ mt: "40px" }}>
          <Grid size={{ xs: 12, lg: "auto", sm: 12, md: 12 }}>
            <Box
              sx={{
                borderRadius: "18px",
                width: {
                  xs: "100%",
                  lg: "100%",
                  md: "100%",
                  sm: "100%",
                },
                height: {
                  xs: "auto",
                  lg: "100%",
                  md: "100%",
                  sm: "100%",
                },
              }}
            >
              <Container
                component="video"
                src={bmw}
                autoPlay
                loop
                controls
                sx={{
                  width: {
                    xs: "100%",
                    lg: "auto",
                    md: "100%",
                    sm: "100%",
                  },
                  height: {
                    xs: "auto",
                    lg: "100%",
                    md: "100%",
                    sm: "100%",
                  },
                  objectFit: "fill",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default HeroSection;