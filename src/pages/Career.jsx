import React from "react";
import { Box, Container, Typography, Grid, Card } from "@mui/material";
import bg from "../assets/images/bg.png";
import box from "../assets/logo/logo3.png";
import logo4 from "../assets/logo/logo4.png";
import abstract from "../assets/images/abstract.png";
import icon1 from "../assets/logo/icon1.png";
import austin from "../assets/images/austin.png";
import frame from "../assets/images/frame.png";
import DownloadApp from "../components/DownloadApp";

export default function Career() {
  return (
    <>
      <Box>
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
              bgcolor: "#E7F1EF",
              display: "flex",
              flexFlow: "row",
              width: { xs: "auto", md: "590px" },
              height: { xs: "auto", md: "78px" },
              borderRadius: { xs: "4px", md: "8px" },
              pt: { xs: "5px", md: "12px" },
              pr: { xs: "30px", md: "24px" },
              pb: { xs: "5px", md: "12px" },
              pl: { xs: "auto", md: "12px" },
              gap: "9px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src={abstract}
              alt="abstract"
              sx={{
                display: { xs: "block", md: "block" },
                position: "absolute",
                right: { xs: 50, md: 170, lg: 330, sm: 160, xl: 920 },
                top: { xs: 50, md: 170, lg: 170, sm: 130, xl: 170 },
                width: { xs: 0, md: 50, lg: 50, sm: 30, xl: 50 },
                height: "auto",
              }}
            />
            <Box
              component="img"
              src={box}
              alt="email logo"
              sx={{
                width: { xs: "24px", md: "48px", sm: "48px" },
                height: { xs: "24px", md: "48px", sm: "48px" },
                borderRadius: "6px",
                gap: "10px",
                padding: "6px",
              }}
            />
            <Typography
              sx={{
                font: "Be Vietnam Pro",
                fontWeight: "600",
                fontStyle: "SemiBold",
                fontSize: { xs: "15px", md: "38px", sm: "20px" },
              }}
            >
              Be a part of our
              <span style={{ color: "#3D8F81" }}> Team.</span>
            </Typography>
            <Box
              component="img"
              src={logo4}
              alt="email logo"
              sx={{
                width: { xs: "24px", md: "48px", sm: "48px" },
                height: { xs: "24px", md: "48px", sm: "48px" },
                borderRadius: "6px",
                gap: "10px",
              }}
            />
          </Container>

          <Container>
            <Box
              sx={{
                display: "flex",
                width: "auto",
                height: { lg: "252px", sm: "150px", xs: "150px" },
                pt: { xs: "50px", md: "100px", sm: "50px" },
                gap: "20px",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: { xs: "auto", md: "1280px" },
                  height: { xs: "100px", md: "172px", sm: "100px" },
                  opacity: 1,
                  gap: "40px",
                  borderRadius: "10px",
                  padding: "0px",
                  bgcolor: "#E7F1EF",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: 500,
                    fontStyle: "normal",
                    fontSize: { xs: "12px", md: "24px", sm: "15px" },
                    lineHeight: "150%",
                    letterSpacing: "0px",
                    textAlign: "center",
                    color: "#333333",
                  }}
                >
                  We are so glad you want to join us in exploring a world of
                  endless opportunities at Goparcel.
                  <br />
                  Let’s find a spot for you.
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* GRID SECTION 1 */}
        <Grid
          container
          spacing={{ xs: 1, md: 3 }}
          justifyContent="center"
          alignItems="stretch"
        >
          <Grid size={12}>
            <Container
              sx={{
                width: { md: "auto" },
                height: "auto",
                opacity: 1,
                pt: { xs: 0, md: "100px", sm: 0 },
                pb: { xs: "0px", md: "100px" },
                gap: "60px",
                transform: "rotate(0deg)",
              }}
            >
              <Box sx={{ width: "auto", height: "57px", pb: "50px" }}>
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: 700,
                    fontStyle: "normal",
                    fontSize: { xs: "25px", md: "38px" },
                    lineHeight: "150%",
                    textAlign: "center",
                    color: "#262626",
                  }}
                >
                  Why work with us.
                </Typography>
              </Box>

              <Box
                sx={{
                  height: { xs: "auto", md: "154px" },
                  gap: "20px",
                  display: "flex",
                  flexFlow: { xs: "column", md: "row" },
                }}
              >
                <Card
                  sx={{
                    width: { xs: "auto", md: "349.33px" },
                    borderRadius: "12px",
                    p: 2.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    bgcolor: "#E7F1EF",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: "40px", md: "54px" },
                      height: { xs: "40px", md: "54px" },
                      borderRadius: "6px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={icon1}
                      alt="Reward Icon"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 600,
                      fontStyle: "normal",
                      fontSize: { xs: "13px", md: "20px", sm: "17px" },
                      lineHeight: "150%",
                      letterSpacing: "0px",
                      verticalAlign: "middle",
                    }}
                  >
                    We pride ourselves on rewarding great work with great
                    compensation.
                  </Typography>
                </Card>

                <Card
                  sx={{
                    width: { xs: "auto", md: "349.33px" },
                    borderRadius: "12px",
                    p: 2.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    bgcolor: "#E7F1EF",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: "40px", md: "54px" },
                      height: { xs: "40px", md: "54px" },
                      borderRadius: "6px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={icon1}
                      alt="Reward Icon"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 600,
                      fontStyle: "normal",
                      fontSize: { xs: "13px", md: "20px", sm: "17px" },
                      lineHeight: "150%",
                      letterSpacing: "0px",
                      verticalAlign: "middle",
                    }}
                  >
                    We pride ourselves on rewarding great work with great
                    compensation.
                  </Typography>
                </Card>

                <Card
                  sx={{
                    width: { xs: "auto", md: "349.33px" },
                    borderRadius: "12px",
                    p: 2.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    bgcolor: "#E7F1EF",
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: "40px", md: "54px" },
                      height: { xs: "40px", md: "54px" },
                      borderRadius: "6px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={icon1}
                      alt="Reward Icon"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 600,
                      fontStyle: "normal",
                      fontSize: { xs: "13px", md: "20px", sm: "17px" },
                      lineHeight: "150%",
                      letterSpacing: "0px",
                      verticalAlign: "middle",
                    }}
                  >
                    We pride ourselves on rewarding great work with great
                    compensation.
                  </Typography>
                </Card>
              </Box>
            </Container>

            <Box
              sx={{
                display: "flex",
                gap: "16px",
                overflowX: "auto",
                whiteSpace: "nowrap",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": {
                  display: "none",
                },
                pt: 2,
              }}
            >
              <Box
                component="img"
                src={austin}
                sx={{
                  width: "305px",
                  height: "228px",
                  objectFit: "cover",
                  flexShrink: 0,
                  borderTop: "10px solid #0C7362",
                }}
              />

              <Box
                component="img"
                src={austin}
                sx={{
                  width: "305px",
                  height: "228px",
                  objectFit: "cover",
                  flexShrink: 0,
                  borderTop: "10px solid #0C7362",
                }}
              />
              <Box
                component="img"
                src={austin}
                sx={{
                  width: "305px",
                  height: "228px",
                  objectFit: "cover",
                  flexShrink: 0,
                  borderTop: "10px solid #0C7362",
                }}
              />
              <Box
                component="img"
                src={austin}
                sx={{
                  width: "305px",
                  height: "228px",
                  objectFit: "cover",
                  flexShrink: 0,
                  borderTop: "10px solid #0C7362",
                }}
              />
              <Box
                component="img"
                src={austin}
                sx={{
                  width: "305px",
                  height: "228px",
                  objectFit: "cover",
                  flexShrink: 0,
                  borderTop: "10px solid #0C7362",
                }}
              />
            </Box>
          </Grid>
        </Grid>

        {/* GRID SECTION 2 */}
        <Grid
          container
          spacing={3}
          alignItems="center"
          justifyContent="center"
        >
          <Container
            sx={{
              width: { xs: "auto", md: "1280px" },
              height: { lg: "700px", xs: "700px", md: "400px" },
              gap: { xs: "0px", md: "20px" },
              transform: "rotate(0deg)",
              opacity: 1,
              pt: { xs: "70px", md: "100px" },
              display: "flex",
              flexFlow: { xs: "column", md: "row", sm: "row" },
            }}
          >
            <Box
              sx={{
                width: { xs: "auto", lg: "630px" },
                height: { xs: "auto", lg: "633px" },
              }}
            >
              <Box
                component="img"
                src={frame}
                sx={{
                  width: { xs: "290px", lg: "756px", sm: "450px" },
                  height: { xs: "auto", lg: "633px", sm: "auto" },
                  position: "relative",
                  left: { xs: "0", lg: "-126px", sm: "-80px", md: "-40px" },
                  transform: "rotate(0deg)",
                  opacity: 1,
                }}
              />
            </Box>

            <Box
              sx={{
                width: { xs: "100px", lg: "630px" },
                height: { xs: "auto", lg: "521px" },
                pt: { lg: "68px", sm: "20px", xs: "20px" },
                pr: { lg: "60px", sm: "150px" },
                pb: { lg: "98px", md: "0" },
                pl: { lg: "20px", sm: "0" },
                gap: { xs: "0", lg: "40px" },
                transform: "rotate(0deg)",
                opacity: 1,
                alignItems: { lg: "center" },
                display: { xs: "flex", lg: "flex" },
                flexFlow: { xs: "column", lg: "column" },
                justifyContent: { xs: "none", lg: "center", md: "center" },
              }}
            >
              <Box
                sx={{
                  width: { xs: "auto", lg: "510px" },
                  height: "157px",
                  gap: "16px",
                  display: "flex",
                  flexFlow: "column",
                }}
              >
                <Box
                  sx={{
                    width: { xs: "auto", lg: "510px" },
                    height: "27px",
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: "18px",
                      lineHeight: "150%",
                      letterSpacing: "0px",
                    }}
                  >
                    Career{" "}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: { xs: "280px", lg: "510px" },
                    height: "114px",
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 700,
                      fontStyle: "normal",
                      fontSize: { xs: "22px", lg: "38px" },
                      lineHeight: "150%",
                      letterSpacing: "0px",
                      color: "#262626",
                    }}
                  >
                    Do great work in a strong culture and live your life{" "}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  width: { xs: "auto", md: "510px" },
                  height: "128px",
                  gap: "24px",
                  pt: { xs: "0", lg: "30px" },
                  transform: "rotate(0deg)",
                  opacity: 1,
                }}
              >
                <Box
                  sx={{
                    width: { xs: "280px", md: "510px" },
                    height: { xs: "auto", md: "81px" },
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: "18px",
                      lineHeight: "150%",
                      letterSpacing: "0px",
                    }}
                  >
                    Well, we are packed, so no open vacancies now. But we have
                    awesome jobs for awesome people. Tell us about yourself, and
                    we will try to find something for you.
                  </Typography>
                </Box>
                <Box sx={{ pt: "15px" }}>
                  <Box sx={{ width: "144px", height: "26px" }}>
                    <Typography
                      sx={{
                        font: "Be Vietnam Pro",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "26px",
                        letterSpacing: "0px",
                      }}
                    >
                      hr@Goparcel.com
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Container>
        </Grid>
      </Box>
      <DownloadApp />
    </>
  );
}
