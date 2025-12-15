import React from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import img from "../assets/logo/img.png";
import courier from "../assets/logo/logo2.png";
import deliveryImg from "../assets/logo/team.jpg";
import abstract from "../assets/logo/Abstract.png";
import DownloadApp from "../components/DownloadApp";

export default function BecomeCourier() {
  return (
    <>
      {/* This Grid item will sit inside a parent Grid container */}
      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            minHeight: {
              xs: 250,
              sm: 350,
              md: 450,
              lg: 550,
              xl: 650,
            },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            pt: { xs: "20px", md: "0" },
          }}
        >
          {/* Abstract background image */}
          <Box
            component="img"
            src={img}
            alt="abstract background"
            sx={{
              backgroundColor: "#0C7362",
              position: "absolute",
              backgroundSize: "cover",
              objectFit: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              width: "100%",
              minHeight: {
                xs: 250,
                sm: 350,
                md: 450,
                lg: 550,
                xl: 650,
              },
            }}
          />

          {/* Courier Image */}
          <Box
            component="img"
            src={courier}
            alt="courier on scooter"
            sx={{
              position: "absolute",
              right: { xs: "0", md: "40px", xl: "600px" },
              bottom: "0",
              width: {
                xs: "115px",
                sm: "220px",
                md: "280px",
                lg: "350px",
                xl: "450px",
              },
              height: "auto",
              zIndex: 1,
            }}
          />

          {/* Content Container */}
          <Container
            sx={{
              position: "relative",
              zIndex: 5,
              color: "#FFFFFF",
              px: { xs: 2, md: 3 },
            }}
          >
            {/* Proper Grid for text + button */}
            <Grid container spacing={2}>
              {/* Heading */}
              <Grid size={{ xs: 12 }}>
                <Typography
                  sx={{
                    textAlign: "left",
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "16px", sm: "32px", md: "48px" },
                    lineHeight: "120%",
                  }}
                >
                  Become a delivery
                  <br />
                  superhero and start earning
                </Typography>
              </Grid>

              {/* Paragraph */}
              <Grid size={{ xs: 12 }}>
                <Typography
                  sx={{
                    textAlign: "left",
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 400,
                    fontSize: { xs: "10px", sm: "14px", md: "18px" },
                    lineHeight: "150%",
                    color: "#F7F7F7",
                    maxWidth: "950px",
                    width: "100%",
                  }}
                >
                  With Go Parcel, you can have flexible working hours and
                  <br />
                  help us make deliveries in your city.
                </Typography>
              </Grid>

              {/* Button */}
              <Box
                sx={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "flex-start",
                  pt: { xs: 0, md: 0 },
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#fff",
                    color: "#0C7362",
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: { xs: "10px", md: "16px" },
                    px: { xs: 1.2, sm: 2, md: 4, lg: 6, xl: 8 },
                    py: { xs: 0.8, sm: 1, md: 1.2, lg: 1.5, xl: 1.8 },
                    borderRadius: 2,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#FFFFFF" },
                  }}
                >
                  Become a Go Parcel driver
                </Button>
              </Box>
            </Grid>
          </Container>
        </Box>
      </Grid>

      <Grid
        container
        sx={{
          width: {
            xs: "94%",
            sm: "92%",
            md: "95%",
            lg: "1280px",
            xl: "1700px",
          },
          height: {
            xs: "auto",
            sm: "auto",
            md: "765px",
            lg: "765px",
            xl: "765px",
          },
          gap: "20px",
          pt: "100px",
          pb: "20%",
          mx: "auto",
          justifyContent: "center",
        }}
      >
        {/* TOP STRIP */}
        <Box
          sx={{
            width: {
              xs: "100%",
              sm: "92%",
              md: "1280px",
              lg: "1280px",
              xl: "1700px",
            },
            borderRadius: "10px",
            p: { xs: "20px", sm: "24px", md: "50px" },
            bgcolor: "#E7F1EF",
            mx: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            mb: { xs: 2, md: 3 },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Be Vietnam Pro, sans-serif",
              fontWeight: 500,
              width: {
                xs: "100%",
                sm: "100%",
                md: "80%",
                lg: "88%",
                xl: "100%",
              },
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
              lineHeight: "150%",
              color: "#333333",
            }}
          >
            Welcome to the Courier Hub of Go Parcel, the leading name in
            intelligent logistics solutions across Nigeria. When our customers
            need their parcel to go, they choose Go Parcel.
          </Typography>
        </Box>

        {/* SINGLE GRID that contains LEFT & RIGHT */}
        <Grid
          container
          sx={{
            width: "100%",
            alignItems: "stretch",
            gap: { xs: 2, md: 3 },
            flexWrap: { xs: "wrap", md: "nowrap", sm: "nowrap" },
            justifyContent: {
              xs: "center",
              lg: "space-between",
              sm: "center",
            },
          }}
        >
          {/* LEFT — Image (md:7 / xs:12) */}
          <Grid size={{ xs: 12, md: 6, lg: 6 }}>
            <Box
              sx={{
                borderRadius: "16px",
                p: {
                  xs: "10px",
                  sm: "14px",
                  md: "18px",
                  lg: "20px",
                  xl: "20px",
                },
                background: "#6DA2A1",

                maxWidth: {
                  xs: "285px",
                  sm: "340px",
                  md: "460px",
                  lg: "590px",
                  xl: "1200px",
                },
              }}
            >
              <Card
                elevation={0}
                sx={{
                  borderRadius: 0,
                  overflow: "hidden",
                  position: "relative",
                  height: {
                    xs: 220,
                    sm: "365px",
                    md: "331px",
                    lg: "331px",
                    xl: "440px",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={deliveryImg}
                  alt="Delivery team"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                {/* teal tint overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(3,84,73,0.35)",
                    mixBlendMode: "multiply",
                    pointerEvents: "none",
                  }}
                />
              </Card>
            </Box>
          </Grid>

          {/* RIGHT — Info Card (md:5 / xs:12) */}
          <Grid
            size={{ xs: 12, md: 6, lg: 6 }}
            sx={{
              display: "flex",
            }}
          >
            <Card
              elevation={0}
              sx={{
                bgcolor: "#E7F1EF",
                borderRadius: "10px",

                maxWidth: {
                  md: "460px",
                  lg: "630px",
                  xl: "800px",
                  sm: "340px",
                },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: {
                  xs: "auto",
                  md: "300px",
                  lg: "371px",
                  xl: "480px",
                  sm: "280px",
                },
                p: 0,
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "1.05rem", md: "1.25rem" },
                    color: "#163f38",
                    mb: 1.5,
                  }}
                >
                  Ready for a hassle-free courier experience?
                </Typography>

                <Typography
                  sx={{
                    color: "#51605d",
                    fontSize: { xs: "0.9rem", md: "0.95rem" },
                    lineHeight: 1.7,
                  }}
                >
                  If you’re as committed as we are to ensuring packages are
                  delivered on time every time, we want you on our team! Sign up
                  today and join our team of dedicated couriers who are changing
                  the game in logistics. When you need your job to go, choose Go
                  Parcel.
                </Typography>
              </CardContent>

              <Box sx={{ p: { xs: 3, md: "auto", xl: 4 }, pt: 0 }}>
                <Button
                  sx={{
                    bgcolor: "#2f8f76",
                    color: "#fff",
                    textTransform: "none",
                    fontWeight: 600,
                    px: { xs: 2.5, md: 3.5 },
                    py: { xs: 0.9, md: 1.1 },
                    borderRadius: 2,
                    "&:hover": { bgcolor: "#27795f" },
                  }}
                >
                  Sign Up as a Go Parcel Courier Today
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Grid>

      {/* Become a courier */}

      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            position: "relative",
            width: { xs: "auto", md: "100%" },
            height: { xs: "180px", md: "381px" },
            backgroundColor: "#3D8F81",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            pt: { xs: "20px", md: "0" },
          }}
        >
          <Box
            component="img"
            src={abstract}
            alt="abstract background"
            sx={{
              position: "absolute",
              left: "55%",
              top: "65%",
              transform: "translate(-50%, -50%)",
              width: { xs: "150px", md: "380px" },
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
              right: { xs: "0", md: "40px" },
              bottom: "0",
              width: { xs: "85px", md: "280px", sm: "150px" },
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
                fontSize: { xs: "16px", md: "48px" },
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
                fontSize: { xs: "10px", md: "18px" },
                lineHeight: "150%",
                color: "#F7F7F7",
                maxWidth: {
                  md: "690px",
                  lg: "950px",
                  xl: "800px",
                  sm: "500px",
                },
              }}
            >
              We are continually expanding and looking to partner with dedicated
              delivery drivers. Be a part of a team that values your commitment
              and hard work while providing you with opportunities to grow
              professionally.
            </Typography>
            <Grid size={{ xs: 12, md: 6 }}>
              <Button
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: { xs: "70px", md: "191px" },
                  height: { xs: "auto", md: "69px" },
                  borderRadius: { xs: "4px", md: "8px" },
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
                    fontSize: { xs: "12px", md: "22px" },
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

      {/* FEATURES */}

      <Grid
        container
        sx={{
          width: { xs: "94%", sm: "92%", md: "95%" },
          mx: "auto",
          pt: { xs: 6, md: 10 },
          pb: { xs: 6, md: 10 },
          justifyContent: "center",
        }}
      >
        <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} alignItems="stretch">

          {/* CARD 1 & 2 */}

          <Grid
            size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row", md: "row", sm: "row" },
              gap: { xs: 2, sm: 3, lg: 3.5 },
              alignItems: "stretch",
              justifyContent: { xs: "center", lg: "space-between" },
              width: "100%",
            }}
          >
            <Card
              elevation={0}
              sx={{
                borderRadius: "10px",
                border: "3px solid #E7F1EF",
                bgcolor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                height: { xs: "auto", sm: 270, md: 270, lg: 234, xl: 240 },
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <CardContent sx={{ flex: 1, p: { xs: 2, sm: 3, md: 4 } }}>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    color: "#262626",
                    mb: 1.5,
                  }}
                >
                  Craft Your Own Schedule
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontSize: { xs: ".85rem", md: ".95rem" },
                    color: "#4C4C4D",
                    lineHeight: 1.7,
                  }}
                >
                  Our cutting-edge app is designed to facilitate flexible
                  delivery operations across Nigeria. As a Go Parcel courier,
                  you can work according to your schedule. You can enjoy the
                  freedom of choosing your own working hours and connect
                  directly with customers through our app to ensure safe, secure
                  delivery of their goods.
                </Typography>
              </CardContent>
            </Card>

            <Card
              elevation={0}
              sx={{
                borderRadius: "10px",
                border: "3px solid #E7F1EF",
                bgcolor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                height: { xs: "auto", sm: 270, md: 270, lg: 234, xl: 240 },
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <CardContent sx={{ flex: 1, p: { xs: 2, sm: 3, md: 4 } }}>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    color: "#262626",
                    mb: 1.5,
                  }}
                >
                  Pickup and Delivery – The Way You Prefer
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontSize: { xs: ".85rem", md: ".95rem" },
                    color: "#4C4C4D",
                    lineHeight: 1.7,
                  }}
                >
                  We understand the value of convenience. With Go Parcel, you
                  can choose to collect parcels directly from customers’
                  doorsteps or from our Parcel Hub. Our systems are designed to
                  make your delivery routes as efficient as possible.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* CARD 3 & 4 */}

          <Grid
            size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row", md: "row", sm: "row" },
              gap: { xs: 2, sm: 3, lg: 3.5 },
              alignItems: "stretch",
              justifyContent: { xs: "center", lg: "space-between" },
              width: "100%",
            }}
          >
            <Card
              elevation={0}
              sx={{
                borderRadius: "10px",
                border: "3px solid #E7F1EF",
                bgcolor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                height: { xs: "auto", sm: 270, md: 270, lg: 234, xl: 240 },
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <CardContent sx={{ flex: 1, p: { xs: 2, sm: 3, md: 4 } }}>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    color: "#262626",
                    mb: 1.5,
                  }}
                >
                  Grow Your Earnings with Us
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontSize: { xs: ".85rem", md: ".95rem" },
                    color: "#4C4C4D",
                    lineHeight: 1.7,
                  }}
                >
                  At Go Parcel, we believe in rewarding your hard work and
                  dedication. Join us and experience a better way to earn with
                  our competitive pay model that includes incentives for on-time
                  delivery and customer satisfaction.
                </Typography>
              </CardContent>
            </Card>

            <Card
              elevation={0}
              sx={{
                borderRadius: "10px",
                border: "3px solid #E7F1EF",
                bgcolor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                height: { xs: "auto", sm: 270, md: 270, lg: 234, xl: 240 },
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <CardContent sx={{ flex: 1, p: { xs: 2, sm: 3, md: 4 } }}>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    color: "#262626",
                    mb: 1.5,
                  }}
                >
                  Join Our Courier Team
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Be Vietnam Pro", sans-serif',
                    fontSize: { xs: ".85rem", md: ".95rem" },
                    color: "#4C4C4D",
                    lineHeight: 1.7,
                  }}
                >
                  Our couriers are the backbone of our commitment to reliable,
                  on-time delivery. As a Go Parcel courier, you don't just
                  perform deliveries - you make a real difference by helping
                  local retailers, SMEs, e-commerce companies, and individuals
                  meet their logistical needs easily and effectively.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>

      <DownloadApp />
    </>
  );
}
