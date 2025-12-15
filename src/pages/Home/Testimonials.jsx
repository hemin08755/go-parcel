import React from "react";
import {
  Avatar,
  Box,
  Card,
  Container,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import icon5 from "../../assets/logo/icon5.png";
import icon6 from "../../assets/logo/icon6.png";
import icon7 from "../../assets/logo/icon7.png";

export default function Testimonials() {
  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "auto", md: "auto" },
        pt: { xs: "60px", md: "100px" },
        pb: { xs: "60px", md: "100px" },
        backgroundColor: "#FFFFFF",
      }}
    >

      <Container maxWidth="lg">
        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >

          <Grid size={{ xs: 12, md: 8 }}>
            <Typography
              sx={{
                fontFamily: "Be Vietnam Pro, sans-serif",
                fontWeight: 600,
                fontStyle: "normal",
                fontSize: { xs: "24px", md: "38px" },
                lineHeight: "150%",
                textAlign: "left",
              }}
            >
              Our Testimonials
            </Typography>

            <Typography
              sx={{
                fontFamily: "Be Vietnam Pro, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                textAlign: "left",
                fontSize: { xs: "12px", md: "16px" },
                lineHeight: "150%",
                letterSpacing: "0",
                mt: 1,
              }}
            >
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac
              cum eget habitasse in velit fringilla feugiat senectus in.
            </Typography>
          </Grid>


          <Grid
            size={{
              xs: 12,
              md: 4
            }}
            sx={{ textAlign: { xs: "left", md: "right" }, mt: { xs: 2, md: 0 } }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "flex-start", md: "flex-end" },
              }}
            >
              <Button
                sx={{
                  width: { xs: "100px", sm: "110px" },
                  height: "45px",
                  backgroundColor: "#3D8F81",
                  p: "12px 16px",
                  gap: "8px",
                  borderRadius: "6px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#357a6f",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Be Vietnam Pro, sans-serif",
                    fontWeight: 500,
                    fontStyle: "normal",
                    fontSize: "14px",
                    lineHeight: "150%",
                    letterSpacing: "0",
                    color: "#FFFFFF",
                    textAlign: "center",
                  }}
                >
                  View All
                </Typography>
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>


      <Box
        sx={{
          pt: { xs: "40px", md: "60px" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "1280px",
            overflowX: "auto",
            px: { xs: 2, md: 4 },
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: { xs: 3, sm: 9 },
            }}
          >

            <Box sx={{ flex: "0 0 auto", maxWidth: 350 }}>
              <Card
                sx={{
                  width: { md: "100%", xs: '240px', sm: '100%' },
                  minHeight: "200px",
                  borderRadius: "10px",
                  backgroundColor: "#E7F1EF",
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: "24px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Be Vietnam Pro, sans-serif",
                    fontSize: "14px",
                    lineHeight: "150%",
                    color: "#4C4C4D",
                  }}
                >
                  "I recently used the parcel delivery app and I must say, it
                  exceeded my expectations! The delivery was prompt and the
                  tracking feature was incredibly helpful. I highly recommend it
                  to anyone needing reliable delivery services!"
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    pt: "10px",
                  }}
                >
                  <Avatar
                    src={icon5}
                    sx={{ width: 45, height: 45, borderRadius: "5px" }}
                  />
                  <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                    Kurt Bates
                  </Typography>
                </Box>
              </Card>
            </Box>

            <Box sx={{ flex: "0 0 auto", maxWidth: 350 }}>
              <Card
                sx={{
                  width: { md: "100%", xs: '240px', sm: '100%' },
                  minHeight: "200px",
                  borderRadius: "10px",
                  backgroundColor: "#E7F1EF",
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: "24px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Be Vietnam Pro, sans-serif",
                    fontSize: "14px",
                    lineHeight: "150%",
                    color: "#4C4C4D",
                  }}
                >
                  "I recently used the parcel delivery app and I must say, it
                  exceeded my expectations! The delivery was prompt and the
                  tracking feature was incredibly helpful. I highly recommend it
                  to anyone needing reliable delivery services!"
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    pt: "10px",
                  }}
                >
                  <Avatar
                    src={icon5}
                    sx={{ width: 45, height: 45, borderRadius: "5px" }}
                  />
                  <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                    Kurt Bates
                  </Typography>
                </Box>
              </Card>
            </Box>


            <Box sx={{ flex: "0 0 auto", maxWidth: 350 }}>
              <Card
                sx={{
                  width: { md: "100%", xs: '240px', sm: '100%' },
                  minHeight: "200px",
                  borderRadius: "10px",
                  backgroundColor: "#E7F1EF",
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: "24px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Be Vietnam Pro, sans-serif",
                    fontSize: "14px",
                    lineHeight: "150%",
                    color: "#4C4C4D",
                  }}
                >
                  "This app made sending my packages a breeze! The interface is
                  user-friendly, and real-time tracking is amazing. A game
                  changer!"
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    pt: "10px",
                  }}
                >
                  <Avatar
                    src={icon6}
                    sx={{ width: 45, height: 45, borderRadius: "5px" }}
                  />
                  <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                    Rhonda Rhodes
                  </Typography>
                </Box>
              </Card>
            </Box>


            <Box sx={{ flex: "0 0 auto", maxWidth: 350 }}>
              <Card
                sx={{
                  width: { md: "100%", xs: '240px', sm: '100%' },
                  minHeight: "200px",
                  borderRadius: "10px",
                  backgroundColor: "#E7F1EF",
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: "24px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Be Vietnam Pro, sans-serif",
                    fontSize: "14px",
                    lineHeight: "150%",
                    color: "#4C4C4D",
                  }}
                >
                  "Fantastic experience! Package arrived on time and in perfect
                  condition. Customer service was top-notch!"
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    pt: "10px",
                  }}
                >
                  <Avatar
                    src={icon7}
                    sx={{ width: 45, height: 45, borderRadius: "5px" }}
                  />
                  <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                    Jerry Helfer
                  </Typography>
                </Box>
              </Card>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}