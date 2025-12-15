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
import msg from "../assets/logo/msg.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <Box
      sx={{
        width: { xs: "100%", sm: "100%", md: "auto" },
        bgcolor: "#0C7362",
        position: "relative",
        overflowX: "hidden",
        display: "flex",
      }}
    >
      <Container
        sx={{
          pt: { xs: 3, md: 6 },
          pb: { xs: 3, md: 4 },
          px: { xs: 2, md: 0 },
          width: { md: "950px", lg: "1280px" },
        }}
      >
        <Grid
          container
          spacing={{ xs: 3, md: 5 }}
          alignItems="flex-start"
          justifyContent="space-between"
        >
          {/* Left column: logo + contacts */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Box
                component="img"
                src={logo6}
                alt="Go Parcel"
                sx={{
                  width: { xs: 70, md: 94 },
                  height: { xs: 40, md: 54 },
                  objectFit: "contain",
                  display: "block",
                }}
              />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {/* email */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 1,
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={mail}
                    sx={{
                      width: { xs: 15, md: 17, lg: "17.5px" },
                      height: { xs: 11, md: 13, lg: "13.75px" },
                    }}
                  />
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: 11, md: 16 },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                      wordBreak: "break-word",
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
                    gap: 1,
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={call}
                    sx={{
                      width: { xs: 14, md: 16, lg: "17.5px" },
                      height: { xs: 14, md: 16, lg: "17.5px" },
                    }}
                  />
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: 11, md: 16 },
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
                    gap: 1,
                    alignItems: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={location}
                    sx={{
                      width: { xs: 11, md: 12, lg: "13.75px" },
                      height: { xs: 14, md: 15, lg: "16.87px" },
                    }}
                  />
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: 11, md: 16 },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    Nigeria
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Right side columns */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Grid
              container
              spacing={{ xs: 5, md: 5, lg: 8, sm: 3 }}
              justifyContent={{ xs: "center", lg: "flex-end" }}
            >
              {/* Column 1 */}
              <Grid size={{ xs: 6, md: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.75,
                    textAlign: "left",
                  }}
                >
                  <Typography
                    component={Link}
                    to="/about"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    sx={{
                      font: "Be Vietnam Pro",
                      textDecoration: "none",
                      fontWeight: 400,
                      fontSize: { xs: 13, md: 16 },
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
                      fontSize: { xs: 12, md: 16 },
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
                      fontSize: { xs: 13, md: 16 },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    FAQS
                  </Typography>
                </Box>
              </Grid>

              {/* Column 2 */}
              <Grid size={{ xs: 6, md: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.75,
                    textAlign: "left",
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: 13, md: 16 },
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
                      fontSize: { xs: 13, md: 16 },
                      lineHeight: "150%",
                      color: "#FFFFFF",
                    }}
                  >
                    Deliver a courier
                  </Typography>
                </Box>
              </Grid>

              {/* Column 3: social */}
              <Grid size={{ xs: 12, md: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    alignItems: { xs: "center", md: "flex-start" },
                    textAlign: { xs: "center", md: "left" },
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontSize: { xs: 14, md: 18 },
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
                      gap: 1.25,
                      justifyContent: { xs: "center", md: "flex-start" },
                      flexWrap: "wrap",
                    }}
                  >
                    {[
                      { icon: fb, url: "https://www.facebook.com" },
                      { icon: twi, url: "https://twitter.com" },
                      { icon: insta, url: "https://www.instagram.com" },
                      { icon: link, url: "https://www.linkedin.com" },
                    ].map((item, i) => (
                      <Box
                        key={i}
                        component="a"
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          width: { md: 30, xs: 20, lg: 40, sm: 20 },
                          height: { md: 30, xs: 20, lg: 40, sm: 20 },
                          borderRadius: "6px",
                          bgcolor: "#F8FEDB",
                          p: "8px",
                          border: "1px solid #F1FDB7",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textDecoration: "none",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.icon}
                          sx={{ width: 22, height: 22 }}
                        />
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        <Box sx={{ pt: { xs: 3, md: 4 } }}>
          <Divider
            sx={{
              borderColor: "#F1FDB7",
              opacity: 1,
              width: { xs: "auto", sm: 700, md: 930, lg: 1200 },
            }}
          />
        </Box>

        <Box
          component="img"
          src={msg}
          alt="Msg"
          sx={{
            width: { xs: "40px", sm: "60px", lg: "80px", md: "70px" },
            height: "auto",
            position: "absolute",
            right: { lg: 65, xs: 10, sm: 10, md: 20, xl: 650 },
            bottom: { lg: 60, xs: 70, sm: 45, md: 60 },
          }}
        />

        {/* Bottom bar */}
        <Grid
          container
          alignItems="center"
          justifyContent={{
            xs: "center",
            md: "space-between",
            sm: "space-between",
            lg: "space-between",
          }}
          sx={{ pt: { xs: 1.5, md: 2.5 } }}
          rowSpacing={{ xs: 1, md: 0 }}
        >
          <Grid size={{ xs: 12, md: "auto" }}>
            <Typography
              sx={{
                font: "Be Vietnam Pro",
                fontWeight: 400,
                fontSize: { xs: 12, md: 14 },
                lineHeight: "150%",
                color: "#FFFFFF",
                textAlign: { xs: "center", md: "left" },
              }}
            >
              © 2024 Go Parcel. All rights reserved.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: "auto" }}>
            <Box
              sx={{
                display: "flex",
                gap: { lg: 2, xs: 2 },
                justifyContent: { xs: "left", md: "flex-end" },
                flexDirection: { xs: "row", md: "row" },
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  font: "Be Vietnam Pro",
                  fontWeight: 400,
                  fontSize: { xs: 12, md: 14 },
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
                  fontSize: { xs: 12, md: 14 },
                  lineHeight: "150%",
                  color: "#FFFFFF",
                }}
              >
                Terms and condition
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
