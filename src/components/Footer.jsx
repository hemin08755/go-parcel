import React from "react";
import { Box, Container, Typography, Divider, Grid } from "@mui/material";
import logo6 from "../assets/logo/logo6.png";
import fb from "../assets/logo/fb.png";
import insta from "../assets/logo/insta.png";
import twi from "../assets/logo/twi.png";
import link from "../assets/logo/in.png";
import mail from "../assets/logo/mail.png";
import call from "../assets/logo/call.png";
import location from "../assets/logo/location.png";

export default function Footer() {
  return (
    <Box
      sx={{
        display: "flex",
        width: { xs: "100%", md: "1340px" },
        height: { xs: "auto", md: "345px" },
        bgcolor: "#0C7362",
        position: "relative",
      }}
    >
      <Box
        sx={{
          pt: { xs: "16px", md: "60px" },
          px: { xs: "16px", md: "70px" },
          width: "100%",
        }}
      >
        <Grid>
          {/* TOP SECTION */}
          <Container
            sx={{
              width: { xs: "100%", md: "1340px" },
              height: { xs: "auto", md: "184px" },
              display: "flex",
              flexDirection: { xs: "column", md: "row" }, // mobile: left block upar, right neeche
              justifyContent: "space-between",
              gap: { xs: 3, md: 0 },
              px: 0,
            }}
          >
            {/* LEFT */}
            <Box
              sx={{
                height: { xs: "auto", md: "184px" },
                width: { xs: "100%", md: "304px" },
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {/* logo */}
              <Box
                component="img"
                src={logo6}
                sx={{
                  width: { xs: "80px", md: "94px" },
                  height: { xs: "45px", md: "54px" },
                  borderRadius: "8px",
                }}
              />

              {/* contact */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: { xs: "100%", md: "304px" },
                  gap: "10px",
                }}
              >
                {/* email */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={mail}
                    sx={{
                      width: { xs: "16px", md: "20px" },
                      height: { xs: "12px", md: "15px" },
                    }}
                  />
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "12px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    hello@Go Parcel247.com
                  </Typography>
                </Box>

                {/* phone */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={call}
                    sx={{
                      width: { xs: "16px", md: "20px" },
                      height: { xs: "12px", md: "15px" },
                    }}
                  />
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "12px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    +234 904 636 3333
                  </Typography>
                </Box>

                {/* location */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={location}
                    sx={{
                      width: { xs: "16px", md: "20px" },
                      height: { xs: "12px", md: "15px" },
                    }}
                  />
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "12px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    Nigeria
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* RIGHT – LINKS + SOCIAL */}
            <Box
              sx={{
                width: { xs: "100%", md: "737px" },
                height: { xs: "auto", md: "92px" },
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: { xs: 0, md: 3 },
              }}
            >
              
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: { xs: 0, md: 0 },
                }}
              >
               
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    width: { xs: "60%", md: "229.67px" },
                    gap: "6px",
                    textAlign: "left",
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "13px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    About Us
                  </Typography>

                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "13px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    Refund and cancellation
                  </Typography>

                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "13px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    FAQS
                  </Typography>
                </Box>

              
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    width: { xs: "50%", md: "229.67px" },
                    gap: "6px",
                    textAlign: { xs: "right", md: "left" },
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "13px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    Become a courier
                  </Typography>

                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: "13px", md: "16px" },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    Deliver a courier
                  </Typography>
                </Box>
              </Box>

             
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: { xs: "100%", md: "229.67px" },
                  gap: "8px",
                  alignItems: { xs: "center", md: "flex-start" },
                  textAlign: { xs: "center", md: "left" },
                  mt: { xs: 2, md: 0 },
                }}
              >
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: 400,
                    fontSize: { xs: "14px", md: "18px" },
                    lineHeight: "150%",
                    color: "#FFFFFF",
                  }}
                >
                  Social Profiles
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    justifyContent: { xs: "center", md: "flex-start" },
                  }}
                >
                  {[fb, twi, insta, link].map((icon, i) => (
                    <Box
                      key={i}
                      sx={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "6px",
                        bgcolor: "#F8FEDB",
                        p: "12px",
                        border: "#F1FDB7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        component="img"
                        src={icon}
                        sx={{ width: "22px", height: "22px" }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Container>

          {/* DIVIDER */}
          <Container sx={{ pt: "30px", px: 0 }}>
            <Box sx={{ display: "flex" }}>
              <Divider
                orientation="horizontal"
                flexItem
                sx={{
                  border: "1px solid",
                  width: { xs: "100%", md: "1100px" },
                  color: "#F1FDB7",
                }}
              />
            </Box>
          </Container>

        
<Container
  sx={{
    height: "auto",
    width: { xs: "100%", md: "1280px" },
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: { xs: "center", md: "center" },    
    justifyContent: { xs: "center", md: "space-between" },
    gap: { xs: 1.5, md: "30px" },
    textAlign: { xs: "center", md: "left" }, 
    pt: {xs:'0',md:"30px"},
  }}
>

  <Typography
    sx={{
      font: "Be Vietnam Pro",
      fontWeight: 400,
      fontStyle: "normal",
      fontSize: { xs: "12px", md: "14px" },
      lineHeight: "150%",
      color: "#FFFFFF",
    }}
  >
    © 2024 Go Parcel. All rights reserved.
  </Typography>


  <Box
    sx={{
      display: "flex",
      gap: "24px",
      justifyContent: { xs: "center", md: "flex-start" }, 
      width: { xs: "100%", md: "auto" }, 
      pl: { xs: 0, md: "635px" },    }}
  >
    <Typography
      sx={{
        font: "Be Vietnam Pro",
        fontWeight: 400,
        fontStyle: "normal",
        fontSize: { xs: "12px", md: "14px" },
        lineHeight: "150%",
        color: "#FFFFFF",
      }}
    >
      Privacy Policy
    </Typography>

    <Typography
      sx={{
        font: "Be Vietnam Pro",
        fontWeight: 400,
        fontStyle: "normal",
        fontSize: { xs: "12px", md: "14px" },
        lineHeight: "150%",
        color: "#FFFFFF",
      }}
    >
      Terms and condition
    </Typography>
  </Box>
</Container>

        </Grid>
      </Box>
    </Box>
  );
}
