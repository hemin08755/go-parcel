import React from "react";
import { Box, Card, Container, Grid, Typography, } from "@mui/material";

import image from "../assets/images/image.png";
import logo3 from "../assets/logo/logo3.png";
import logo4 from "../assets/logo/logo4.png";
import abstract from "../assets/images/abstract.png";
import bg from "../assets/images/bg.png";
import image1 from "../assets/images/image1.png";
import image2 from "../assets/images/image2.png";
import image3 from "../assets/images/image3.png";
import image4 from "../assets/images/image4.png";
import DownloadApp from "../components/DownloadApp";

const Aboutus = () => {
  return (
    <>
      <Container maxWidth={false} disableGutters>
        <Box
          sx={{
            display: "flex",
            backgroundImage: ` url(${bg})`,
            bgcolor: "#FFFFFF",
            backgroundRepeat: "repeat-x",
            pt: { xs: 6, sm: 8 },
            justifyContent: "center",
          }}
        >
          <Box sx={{ width: { lg: "100%", md: "950px" }, maxWidth: 1280, px: { xs: 2, sm: 3, md: 0 }, boxSizing: "border-box" }}>
            <Box sx={{ display: "flex", justifyContent: "center", width: { lg: "100%", md: "950px" }, mb: { xs: 2, md: 0 }, pt: { md: 8 } }}>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: { xs: "center", md: "center" },
                  width: { xs: "100%", sm: "92%", md: 555 },
                  maxWidth: { xs: "100%", sm: 920, md: 555 },
                  height: { xs: "auto", md: 78 },
                  borderRadius: 2,
                  backgroundColor: "#E7F1EF",
                  px: { xs: 1.25, sm: 2, md: 3 },
                  py: { xs: 1, md: 1.5 },
                  boxSizing: "border-box",
                  gap: 1,
                  mx: "auto",
                  overflow: "visible",
                }}
              >
                <Box
                  component="img"
                  src={abstract}
                  alt="abstract"
                  sx={{
                    display: { xs: "none", md: "block" },
                    position: "absolute",
                    right: -60,
                    top: -50,
                    width: 50,
                    height: "auto",
                  }}
                />

                <Box sx={{ flex: "0 0 auto", width: { xs: 36, md: 48 }, height: { xs: 36, md: 48 } }}>
                  <Box component="img" src={logo3} alt="logo3" sx={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </Box>

                <Box sx={{ flex: "1 1 auto", minWidth: 0, textAlign: "center", px: 1 }}>
                  <Typography
                    sx={{
                      fontFamily: "Be Vietnam Pro, sans-serif",
                      fontWeight: 600,
                      color: "#000000",
                      fontSize: { xs: "clamp(14px,4vw,16px)", sm: "clamp(16px,2.8vw,20px)", md: 36 },
                      whiteSpace: { xs: "normal", md: "nowrap" },
                      lineHeight: 1.05,
                    }}
                  >
                    Welcome To{" "}
                    <Box component="span" sx={{ color: "#3D8F81", fontWeight: 600, fontFamily: "Be Vietnam Pro, sans-serif" }}>
                      Go Parcel
                    </Box>
                  </Typography>
                </Box>

                <Box sx={{ flex: "0 0 auto", width: { xs: 36, md: 48 }, height: { xs: 36, md: 48 } }}>
                  <Box component="img" src={logo4} alt="logo4" sx={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </Box>
              </Box>
            </Box>

            {/* top grid */}
            <Grid container spacing={2} justifyContent="center" sx={{ mt: { xs: 2, sm: 12, md: 12 }, alignItems: "flex-start", width: "100%" }}>
              {/* left image column */}
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }} sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  sx={{
                    width: { xs: "95%", sm: 560, md: 630 },
                    height: { xs: "auto", md: 630 },
                    borderRadius: 2,
                    backgroundColor: "#6DA2A1",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    p: { xs: 2, md: 1.5 },
                    boxSizing: "border-box",
                    mx: "auto",
                  }}
                >
                  <Box
                    component="img"
                    src={image}
                    alt="about-image"
                    sx={{
                      width: { xs: "100%", sm: 520, md: 600 },
                      maxWidth: 600,
                      height: { xs: "auto", md: 600 },
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </Box>
              </Grid>

              {/* right text column */}
              <Grid size={{ xs: 12, sm: 6, md: 6 }} sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  sx={{
                    minwidth: { xs: "95%", sm: 560, md: 630 },
                    minHeight: { xs: "auto", lg: 630, md: 500 },
                    borderRadius: 2,
                    backgroundColor: "#E7F1EF",
                    p: { xs: 3, sm: 4, md: 6 },
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: { xs: "center", md: "flex-start" },
                    mx: "auto",
                  }}
                >
                  <Box sx={{ width: { xs: "100%", sm: 510, md: 530 }, pt: { md: 2 } }}>
                    <Typography
                      sx={{
                        fontFamily: "Be Vietnam Pro, sans-serif",
                        fontWeight: 500,
                        fontSize: { xs: 16, sm: 20, md: 24 },
                        color: "#333333",
                        lineHeight: 1.6,
                        textAlign: { xs: "left", md: "left" },
                      }}
                    >
                      At Go Parcel, we're more than just a delivery service - we're a highly motivated team driven by an
                      unwavering commitment to our customers. From the bustling streets of Lagos to the plains of Sokoto, we're
                      transforming the face of logistics across Nigeria. As the ultimate courier company, our mission is
                      anchored in speed, reliability, and innovation, while our roots are deeply embedded in the Nigerian
                      communities we serve.
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* full-width section */}
              <Grid size={{ xs: 12 }}>
                <Grid container spacing={3} justifyContent="center" sx={{ width: "100%" }}>
                  <Grid
                    size={{ xs: 12, sm: 12, md: 6 }}
                    sx={{ display: "flex", justifyContent: "center", mt: { xs: 10, md: 10 } }}
                  >
                    <Card
                      sx={{
                        width: { xs: "100%", sm: 520, md: 625 },
                        minHeight: { md: 256 },
                        bgcolor: "#E7F1EF",
                        p: 3,
                        boxSizing: "border-box",
                        borderTop: "6px solid #0C7362",
                        overflow: "hidden",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                        <Box sx={{ width: "100%", mr: 1 }}>
                          <Typography sx={{ fontWeight: 600, fontSize: 20, fontFamily: '"Be Vietnam Pro", sans-serif' }}>
                            Mission
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ width: "100%", minHeight: 168 }}>
                        <Typography
                          sx={{
                            fontSize: { sm: 14, md: 16 },
                            lineHeight: "150%",
                            fontFamily: '"Be Vietnam Pro", sans-serif',
                            color: "#565454",
                          }}
                        >
                          Our mission is to fuel the engine of innovation that drives us. At Go Parcel, we strive to incorporate cutting-edge
                          technology into our operations, pushing the boundaries of what is possible in logistics while working tirelessly to
                          ensure every parcel we’re entrusted with is delivered securely and on time. We're continually exploring new ways to
                          enhance our services, heighten customer convenience, and increase efficiency while maintaining the essence of our
                          signature speedy and reliable deliveries.
                        </Typography>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid
                    size={{ xs: 12, sm: 12, md: 6 }}
                    sx={{ display: "flex", justifyContent: "center", mt: { xs: 1, md: 10 } }}
                  >
                    <Card
                      sx={{
                        width: { xs: "100%", sm: 520, md: 625 },
                        minHeight: { md: 256 },
                        bgcolor: "#E7F1EF",
                        p: 3,
                        boxSizing: "border-box",
                        borderTop: "6px solid #0C7362",
                        overflow: "hidden",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                        <Box sx={{ width: "100%", mr: 1 }}>
                          <Typography sx={{ fontWeight: 600, fontSize: 20, fontFamily: '"Be Vietnam Pro", sans-serif' }}>
                            Vision
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ width: "100%", minHeight: 168 }}>
                        <Typography
                          sx={{
                            fontSize: { sm: 14, md: 16 },
                            lineHeight: "150%",
                            fontFamily: '"Be Vietnam Pro", sans-serif',
                            color: "#565454",
                          }}
                        >
                          Say goodbye to inconvenience. With Go Parcel, our couriers come to you, collecting parcels directly from your
                          doorstep. From local retailers to bustling e-commerce businesses, we ensure On-Time Delivery Nationwide—because your
                          business can't wait, and your customers shouldn’t.
                        </Typography>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid
                    size={{ xs: 12, sm: 12, md: 12 }}
                    sx={{ display: "flex", justifyContent: "center", mt: { xs: 1, md: 0.8 } }}
                  >
                    <Card
                      sx={{
                        display: "flex",
                        flexFlow: "column",
                        width: { xs: "100%", sm: 520, lg: 1280, md: 950 },
                        minHeight: { md: 366 },
                        bgcolor: "#E7F1EF",
                        p: 3,
                        boxSizing: "border-box",
                        borderTop: "6px solid #0C7362",
                        overflow: "hidden",
                        gap: "30px",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                        <Box sx={{ width: "100%", mr: 1 }}>
                          <Typography sx={{ fontWeight: 600, fontSize: 20, fontFamily: '"Be Vietnam Pro", sans-serif' }}>
                            Values
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ width: "100%", minHeight: 24 }}>
                        <Typography
                          sx={{
                            fontSize: { sm: 14, md: 16 },
                            lineHeight: "150%",
                            fontFamily: '"Be Vietnam Pro", sans-serif',
                            color: "#565454",
                            fontWeight: "400",
                          }}
                        >
                          At Go Parcel, we hold parcel security, transparency, and trust paramount among our core values.
                        </Typography>
                      </Box>

                      <Box sx={{ width: "100%", minHeight: 48, display: "flex", flexFlow: "row", gap: "12px", flexWrap: "wrap" }}>
                        <Box sx={{ width: { xs: "100%", md: "128px" }, minHeight: 24 }}>
                          <Typography
                            sx={{
                              fontSize: { sm: 14, md: 16 },
                              lineHeight: "150%",
                              fontFamily: '"Be Vietnam Pro", sans-serif',
                              color: "#0C7362",
                              fontWeight: "600",
                            }}
                          >
                            Parcel Security:
                          </Typography>
                        </Box>
                        <Box sx={{ width: { xs: "100%", lg: "1092px" }, minHeight: 48 }}>
                          <Typography
                            sx={{
                              fontSize: { sm: 14, md: 16 },
                              lineHeight: "150%",
                              fontFamily: '"Be Vietnam Pro", sans-serif',
                              color: "#565454",
                              fontWeight: "400",
                            }}
                          >
                            We understand the importance of your parcel. Our topmost priority is to maintain the integrity and safety of your deliveries, from the moment they are picked up until their safe delivery.
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ width: "100%", minHeight: 48, display: "flex", flexFlow: "row", gap: "12px", flexWrap: "wrap" }}>
                        <Box sx={{ width: { xs: "100%", md: "128px" }, minHeight: 24 }}>
                          <Typography
                            sx={{
                              fontSize: { sm: 14, md: 16 },
                              lineHeight: "150%",
                              fontFamily: '"Be Vietnam Pro", sans-serif',
                              color: "#0C7362",
                              fontWeight: "600",
                            }}
                          >
                            Transparency:
                          </Typography>
                        </Box>
                        <Box sx={{ width: { xs: "100%", lg: "1092px" }, minHeight: 48 }}>
                          <Typography
                            sx={{
                              fontSize: { sm: 14, md: 16 },
                              lineHeight: "150%",
                              fontFamily: '"Be Vietnam Pro", sans-serif',
                              color: "#565454",
                              fontWeight: "400",
                            }}
                          >
                            With our advanced app-based tracking system, we provide real-time updates for your deliveries and open lines of communication with your driver. We believe in maintaining complete openness about the status of your parcel, ensuring you are never left in the dark.
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ width: "100%", minHeight: 48, display: "flex", flexFlow: "row", gap: "12px", flexWrap: "wrap" }}>
                        <Box sx={{ width: { xs: "100%", md: "128px" }, minHeight: 24 }}>
                          <Typography
                            sx={{
                              fontSize: { sm: 14, md: 16 },
                              lineHeight: "150%",
                              fontFamily: '"Be Vietnam Pro", sans-serif',
                              color: "#0C7362",
                              fontWeight: "600",
                            }}
                          >
                            Trust:
                          </Typography>
                        </Box>
                        <Box sx={{ width: { xs: "100%", lg: "1092px" }, minHeight: 48 }}>
                          <Typography
                            sx={{
                              fontSize: { sm: 14, md: 16 },
                              lineHeight: "150%",
                              fontFamily: '"Be Vietnam Pro", sans-serif',
                              color: "#565454",
                              fontWeight: "400",
                            }}
                          >
                            We value the faith you place in us and take immense pride in honoring it. As your trusted delivery partner, we are committed to providing consistent, reliable, and prompt delivery services that deliver on time, every time.
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid
                    size={{ xs: 12 }}
                    sx={{ display: "flex", flexFlow: "column", justifyContent: "center", alignItems: "center", mt: { xs: 10, md: 10 } }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        width: { xs: "100%", sm: 520, lg: 1280, md: "950px" },
                        minHeight: { md: 157, sm: "90px" },
                        bgcolor: "#0C7362",
                        borderRadius: "10px",
                        justifyContent: "center",
                        textAlign: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { sm: 19, md: 38 },
                          lineHeight: "150%",
                          fontFamily: '"Be Vietnam Pro", sans-serif',
                          color: "#E7FC87",
                          fontWeight: "700",
                        }}
                      >
                        Our Story
                      </Typography>
                    </Box>

                    <Grid container spacing={2} justifyContent="center" sx={{ mt: { xs: 2, md: 0 }, alignItems: { lg: "flex-start", md: "center" }, width: "100%" }}>
                      <Grid
                        size={{ xs: 12 }}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          width: { xs: "100%", sm: 520, lg: 1280, md: "950px" },
                          bgcolor: "#E7F1EF",
                          borderRadius: "10px",
                        }}
                      >
                        <Box sx={{ p: { sm: 2, lg: 7.5 } }}>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: { xs: "column", md: "column", lg: "row" },
                              width: { xs: "100%", lg: 1160, md: "950px" },
                              gap: 0,
                              alignItems: { lg: "flex-start", md: "center" },
                            }}
                          >
                            <Box
                              component="img"
                              src={image1}
                              alt="about-image"
                              sx={{
                                width: { xs: "100%", md: 576 },
                                height: { xs: "auto", md: 420 },
                                objectFit: "cover",
                              }}
                            />
                            <Box sx={{ width: { xs: "100%", md: 12 }, height: { lg: 420, md: 2 }, backgroundColor: { lg: "#0C7362", xs: "transparent", md: "transparent" } }} />
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                width: { xs: "100%", md: 574 },
                                gap: "30px",
                                p: { xs: 2, md: "60px" },
                                boxSizing: "border-box",
                              }}
                            >
                              <Box sx={{ width: "101px", height: "46px", borderBottom: "3px solid #0C7362", pt: "8px" }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 24, color: "#0C7362" }}>
                                  Heading
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 454 }, height: { sm: "auto", md: 168 } }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 500, fontSize: 16, color: "#333333" }}>
                                  Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 453 }, height: 24 }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 16, color: "#333333" }}>
                                  July 1, 2025
                                </Typography>
                              </Box>
                            </Box>
                          </Box>

                          {/* second story row */}
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: { xs: "column", lg: "row", md: "column" },
                              width: { xs: "100%", lg: 1160, md: "950px" },
                              gap: 0,
                              mt: { xs: 4, md: -1.05 },
                              alignItems: { lg: "flex-start", md: "center" },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                width: { xs: "100%", md: 574 },
                                gap: "30px",
                                p: { xs: 2, md: "60px" },
                                boxSizing: "border-box",
                                textAlign: { xs: "left", md: "right" },
                                order: { xs: 2, lg: 1, md: 2 },
                              }}
                            >
                              <Box sx={{ width: "101px", height: "46px", borderBottom: "3px solid #0C7362", pt: "8px", ml: { md: "auto" } }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 24, color: "#0C7362" }}>
                                  Heading
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 454 }, height: { sm: "auto", md: 168 } }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 500, fontSize: 16, color: "#333333" }}>
                                  Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 453 }, height: 24 }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 16, color: "#333333" }}>
                                  March 10, 2023
                                </Typography>
                              </Box>
                            </Box>

                            <Box sx={{ width: { md: 12 }, height: { lg: 420, md: 2 }, backgroundColor: { lg: "#0C7362", xs: "transparent", md: "transparent" }, order: { md: 2 } }} />

                            <Box
                              component="img"
                              src={image2}
                              alt="about-image"
                              sx={{
                                width: { xs: "100%", md: 574 },
                                height: { xs: "auto", md: 420 },
                                objectFit: "cover",
                                order: { xs: 1, lg: 2, md: 1 },
                              }}
                            />
                          </Box>

                          {/* third story row */}
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: { xs: "column", lg: "row", md: "column" },
                              width: { xs: "100%", lg: 1160, md: "950px" },
                              gap: 0,
                              mt: { xs: 4, md: -1.05 },
                              alignItems: { lg: "flex-start", md: "center" },
                            }}
                          >
                            <Box
                              component="img"
                              src={image3}
                              alt="about-image"
                              sx={{
                                width: { xs: "100%", md: 574 },
                                height: { xs: "auto", md: 420 },
                                objectFit: "cover",
                              }}
                            />
                            <Box sx={{ width: { md: 12 }, height: { lg: 420, md: 2 }, backgroundColor: { lg: "#0C7362", xs: "transparent", md: "transparent" } }} />

                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                width: { xs: "100%", md: 574 },
                                gap: "30px",
                                p: { xs: 2, md: "60px" },
                                boxSizing: "border-box",
                              }}
                            >
                              <Box sx={{ width: "101px", height: "46px", borderBottom: "3px solid #0C7362", pt: "8px" }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 24, color: "#0C7362" }}>
                                  Heading
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 454 }, height: { sm: "auto", md: 168 } }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 500, fontSize: 16, color: "#333333" }}>
                                  Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 453 }, height: 24 }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 16, color: "#333333" }}>
                                  November 2, 2021
                                </Typography>
                              </Box>
                            </Box>
                          </Box>

                          {/* fourth story row */}
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: { xs: "column", lg: "row", md: "column" },
                              width: { xs: "100%", lg: 1160, md: "950px" },
                              gap: 0,
                              mt: { xs: 4, md: -1.05 },
                              alignItems: { lg: "flex-start", md: "center" },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                width: { xs: "100%", md: 574 },
                                gap: "30px",
                                p: { xs: 2, md: "60px" },
                                boxSizing: "border-box",
                                textAlign: { xs: "left", md: "right" },
                                order: { xs: 2, lg: 1, md: 2 },
                              }}
                            >
                              <Box sx={{ width: "101px", height: "46px", borderBottom: "3px solid #0C7362", pt: "8px", ml: { md: "auto" } }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 24, color: "#0C7362" }}>
                                  Heading
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 454 }, height: { sm: "auto", md: 168 } }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 500, fontSize: 16, color: "#333333" }}>
                                  Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
                                </Typography>
                              </Box>
                              <Box sx={{ width: { xs: "100%", md: 453 }, height: 24 }}>
                                <Typography sx={{ fontFamily: "Be Vietnam Pro, sans-serif", fontWeight: 600, fontSize: 16, color: "#333333" }}>
                                  July 15, 2019
                                </Typography>
                              </Box>
                            </Box>

                            <Box sx={{ width: { md: 12 }, height: { lg: 420, md: 2 }, backgroundColor: { lg: "#0C7362", xs: "transparent", md: "transparent" }, order: { md: 2 } }} />

                            <Box
                              component="img"
                              src={image4}
                              alt="about-image"
                              sx={{
                                width: { xs: "100%", md: 574 },
                                height: { xs: "auto", md: 420 },
                                objectFit: "cover",
                                order: { xs: 1, lg: 2, md: 1 },
                              }}
                            />
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>



        <DownloadApp />
      </Container>
    </>
  );
};

export default Aboutus;