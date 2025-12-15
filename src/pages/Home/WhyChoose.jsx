import React from "react";
import { Box, Card, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import logo1 from "../../assets/logo/icon1.png";
import logo2 from "../../assets/logo/icon2.png";
import logo3 from "../../assets/logo/icon3.png";
import logo4 from "../../assets/logo/icon4.png";

export default function WhyChoose() {
  return (
    <Container
      sx={{
        width: { xs: "auto", lg: "auto" },
        height: { xs: "auto", lg: "840px" },
        pt: { xs: "50px", md: "100px" },
        pb: { xs: "50px", md: "100px" },
        gap: "60px",
      }}
    >
      <Grid size={{ xs: 12 }}>
        <Box>
          <Typography
            sx={{
              font: "Be Vietnam Pro, sans-serif",
              fontWeight: 700,
              fontStyle: "normal",
              fontSize: { xs: "20px", md: "38px" },
              lineHeight: "150%",
              letterSpacing: "0",
              textAlign: "center",
            }}
          >
            Why Choose Go Parcel?
          </Typography>
        </Box>

        <Box sx={{ pt: { xs: "30px", md: "60px" } }}>
          <Container
            sx={{
              height: { xs: "auto", md: "566px" },
              width: { xs: "auto", lg: "1280px", md: "auto" },
            }}
          >
            <Box
              sx={{
                gap: { xs: "15px", md: "30px" },
              }}
            >
              <Grid
                container
                spacing={{ xs: 2, md: 3 }}
                justifyContent="center"
                alignItems="stretch"
              >
                {/* Card 1 */}
                <Grid size={{ xs: "auto", md: "auto", sm: "auto" }}>
                  <Card
                    sx={{
                      width: { xs: "250px", lg: "500px", md: "400px" },
                      height: { xs: "170px", lg: "210px", md: "230px" },
                      borderRadius: "10px",
                      padding: { xs: "10px", lg: "32px" },
                      gap: "20px",
                      bgcolor: "#E7F1EF",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box
                        component="img"
                        src={logo1}
                        alt="email logo"
                        sx={{
                          width: { xs: "25px", md: "54px" },
                          height: { xs: "25px", md: "54px" },
                        }}
                      />
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 600,
                          fontSize: { xs: "15px", md: "20px" },
                          marginBottom: "10px",
                          pt: "10px",
                          pl: "10px",
                        }}
                      >
                        On-Time, Every Time
                      </Typography>
                    </Box>
                    <Box sx={{ pt: "10px" }}>
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: { xs: "10px", md: "16px" },
                          lineHeight: "150%",
                        }}
                      >
                        Are you tired of wondering whether your parcel will
                        arrive on time? Go Parcel is changing the game with our
                        advanced Parcel Delivery System. Experience real-time
                        updates with our superior app-based package tracking,
                        ensuring you always know the status of your deliveries
                      </Typography>
                    </Box>
                  </Card>
                </Grid>

                {/* Card 2 */}
                <Grid size={{ xs: "auto", md: "auto", sm: "auto" }}>
                  <Card
                    sx={{
                      width: { xs: "250px", lg: "500px", md: "400px" },
                      height: { xs: "170px", lg: "210px", md: "230px" },
                      borderRadius: "10px",
                      padding: { xs: "10px", lg: "32px" },
                      gap: "20px",
                      bgcolor: "#E7F1EF",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box
                        component="img"
                        src={logo2}
                        alt="email logo"
                        sx={{
                          width: { xs: "25px", md: "54px" },
                          height: { xs: "25px", md: "54px" },
                        }}
                      />
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 600,
                          fontSize: { xs: "15px", md: "20px" },
                          marginBottom: "0px",
                          pt: "10px",
                          pl: "10px",
                        }}
                      >
                        Nationwide Pickup and Delivery - Whenever, Wherever
                      </Typography>
                    </Box>
                    <Box sx={{ pt: "10px" }}>
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: { xs: "10px", md: "16px" },
                          lineHeight: "150%",
                        }}
                      >
                        Say goodbye to inconvenience. With Go Parcel, our
                        couriers come to you, collecting parcels directly from
                        your doorstep. From local retailers to bustling
                        e-commerce businesses, we ensure On-Time Delivery
                        Nationwide – because your business can't wait, and your
                        customers shouldn’t.
                      </Typography>
                    </Box>
                  </Card>
                </Grid>

                {/* Card 3 */}
                <Grid size={{ xs: "auto", md: "auto", sm: "auto" }}>
                  <Card
                    sx={{
                      width: { xs: "250px", lg: "500px", md: "400px" },
                      height: { xs: "170px", lg: "210px", md: "230px" },
                      borderRadius: "10px",
                      padding: { xs: "10px", lg: "32px" },
                      gap: "20px",
                      bgcolor: "#E7F1EF",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box
                        component="img"
                        src={logo3}
                        alt="email logo"
                        sx={{
                          width: { xs: "25px", md: "54px" },
                          height: { xs: "25px", md: "54px" },
                        }}
                      />
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 600,
                          fontSize: { xs: "15px", md: "20px" },
                          marginBottom: "10px",
                          pt: "10px",
                          pl: "10px",
                        }}
                      >
                        Convenient Customer Pickup at Our Parcel Hub
                      </Typography>
                    </Box>
                    <Box sx={{ pt: "10px" }}>
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: { xs: "10px", md: "16px" },
                          lineHeight: "150%",
                        }}
                      >
                        In addition to our comprehensive door-to-door services,
                        we offer a convenient option for those who prefer to
                        collect their parcels personally. Our Customer Pickup
                        service at the Parcel Hub allows for flexibility and
                        ease in managing your deliveries while ensuring safety
                        if no convenient delivery time is available.
                      </Typography>
                    </Box>
                  </Card>
                </Grid>

                {/* Card 4 */}
                <Grid size={{ xs: "auto", md: "auto", sm: "auto" }}>
                  <Card
                    sx={{
                      width: { xs: "250px", lg: "500px", md: "400px" },
                      height: { xs: "170px", lg: "210px", md: "230px" },
                      borderRadius: "10px",
                      padding: { xs: "10px", lg: "32px" },
                      gap: "20px",
                      bgcolor: "#E7F1EF",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box
                        component="img"
                        src={logo4}
                        alt="email logo"
                        sx={{
                          width: { xs: "25px", md: "54px" },
                          height: { xs: "25px", md: "54px" },
                        }}
                      />
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 600,
                          fontSize: { xs: "15px", md: "20px" },
                          marginBottom: "10px",
                          pt: "10px",
                          pl: "10px",
                        }}
                      >
                        Flexibility at Your Fingertips
                      </Typography>
                    </Box>
                    <Box sx={{ pt: "10px" }}>
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: { xs: "10px", md: "16px" },
                          lineHeight: "150%",
                        }}
                      >
                        Unexpected changes? No problem. With Go Parcel, cancel
                        your delivery without additional fees. Our service is
                        designed around your needs, offering complete control
                        and peace of mind thanks to our app-based tracking.
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>
      </Grid>
    </Container>
  );
}