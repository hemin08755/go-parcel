import React from "react";
import { Box, Container, Typography, Button, Stack, Card, Avatar } from "@mui/material";
import x from "../../assets/logo/x.png";
import plus from "../../assets/logo/plus.png";
import logo5 from "../../assets/logo/logo5.png";
import logo6 from "../../assets/logo/logo6.png";

export default function FAQSection() {
  return (
    <>
      {/* FAQ MAIN SECTION */}
      <Box
        sx={{
          width: "1340px",
          height: "565px",
          bgcolor: "#FFFFFF",
          pb: "80px",
        }}
      >
        <Container
          sx={{
            display: "flex",
            flexFlow: "row",
            width: "1280px",
            height: "708px",
            borderRadius: "12px",
            bgcolor: "#FFFFFF",
            position: "relative",
          }}
        >
          {/* LEFT TEXT BLOCK */}
          <Box
            sx={{
              width: "522px",
              height: "233px",
            }}
          >
            <Typography
              sx={{
                font: "Be Vietnam Pro ",
                fontWeight: "600",
                fontStyle: "SemiBold",
                fontSize: "38px",
                lineHeight: "120%",
                letterSpacing: "0%",
                textAlign: "left",
              }}
            >
              Frequently Asked
              <br />
              Questions
            </Typography>

            <Typography
              sx={{
                font: "Be Vietnam Pro ",
                fontWeight: "600",
                fontStyle: "SemiBold",
                fontSize: "16px",
                lineHeight: "120%",
                letterSpacing: "0%",
                textAlign: "left",
                pt: "10px",
              }}
            >
              Still you have any questions? Contact our Team via {" "}
              <span
                style={{
                  textDecoration: "underline",
                  color: "#719dd8ff",
                }}
              >
                support@Go Parcel.com
              </span>
            </Typography>

            <Box sx={{ pt: "50px" }}>
              <Button
                sx={{
                  display: "flex",
                  flexFlow: "row",
                  width: "150px",
                  height: "45px",
                  borderRadius: "6px",
                  p: "12px 16px 12px 16px",
                  gap: "8px",
                  bgcolor: "#3D8F81",
                }}
              >
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: "500",
                    fontStyle: "Medium",
                    fontSize: "14px",
                    color: "#FFFFFF",
                  }}
                >
                  Check All FAQS
                </Typography>
              </Button>
            </Box>
          </Box>

          {/* RIGHT – FAQ CARDS COLUMN */}
          <Box
            sx={{
              bgcolor: "#FFFFFF",
              width: "738px",
              height: "548px",
            }}
          >
            {/* OPEN QUESTION CARD */}
            <Box
              sx={{
                bgcolor: "#B6D5D0",
                width: "738px",
                height: "240px",
                borderRadius: "6px",
                gap: "24px",
              }}
            >
              <Box sx={{ pt: "20px" }}>
                <Container
                  sx={{
                    bgcolor: "#B6D5D0",
                    width: "658px",
                    height: "64px",
                    gap: "30px",
                    borderBottom: "1px",
                  }}
                >
                  <Box sx={{ display: "flex" }}>
                    <Box
                      sx={{
                        width: "584px",
                        textAlign: "left",
                        pt: "15px",
                      }}
                    >
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: "500",
                          fontStyle: "Medium",
                          fontSize: "18px",
                        }}
                      >
                        Question 1
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: "44px",
                        height: "44px",
                        bgcolor: "#FFFFFF",
                        borderRadius: "6px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Avatar
                        src={x}
                        sx={{ width: "24px", height: "24px" }}
                      ></Avatar>
                    </Box>
                  </Box>
                </Container>
              </Box>

              <Box sx={{ pt: "20px" }}>
                <Container
                  sx={{
                    bgcolor: "#B6D5D0",
                    width: "658px",
                    height: "72px",
                    gap: "30px",
                    borderBottom: "1px",
                  }}
                >
                  <Typography sx={{ textAlign: "left" }}>
                    Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
                    eget elit id imperdiet et. Cras eu sit dignissim lorem nibh
                    et. Ac cum eget habitasse in velit fringilla feugiat senectus
                    in.
                  </Typography>
                </Container>
              </Box>
            </Box>

            {/* CLOSED QUESTION CARD 1 */}
            <Box sx={{ pt: "30px" }}>
              <Box
                sx={{
                  bgcolor: "#B6D5D0",
                  width: "738px",
                  height: "124px",
                  borderRadius: "6px",
                  gap: "24px",
                  flexFlow: "row",
                }}
              >
                <Box sx={{ pt: "20px" }}>
                  <Container
                    sx={{
                      bgcolor: "#B6D5D0",
                      width: "658px",
                      height: "64px",
                      gap: "30px",
                      borderBottom: "1px",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: "584px",
                          textAlign: "left",
                          pt: "10px",
                        }}
                      >
                        <Typography
                          sx={{
                            font: "Be Vietnam Pro",
                            fontWeight: "500",
                            fontStyle: "Medium",
                            fontSize: "18px",
                          }}
                        >
                          Question 1
                        </Typography>
                      </Box>
                      <Box sx={{ pt: "80px" }}></Box>
                      <Box
                        sx={{
                          width: "44px",
                          height: "44px",
                          bgcolor: "#FFFFFF",
                          borderRadius: "6px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Avatar
                          src={plus}
                          sx={{ width: "24px", height: "24px" }}
                        ></Avatar>
                      </Box>
                    </Box>
                  </Container>
                </Box>
              </Box>
            </Box>

            {/* CLOSED QUESTION CARD 2 */}
            <Box sx={{ pt: "30px" }}></Box>
            <Box
              sx={{
                bgcolor: "#B6D5D0",
                width: "738px",
                height: "124px",
                borderRadius: "6px",
                gap: "24px",
              }}
            >
              <Box sx={{ pt: "20px" }}>
                <Container
                  sx={{
                    bgcolor: "#B6D5D0",
                    width: "658px",
                    height: "64px",
                    gap: "30px",
                    borderBottom: "1px",
                    borderRadius: "6px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: "584px",
                        textAlign: "left",
                        pt: "10px",
                      }}
                    >
                      <Typography
                        sx={{
                          font: "Be Vietnam Pro",
                          fontWeight: "500",
                          fontStyle: "Medium",
                          fontSize: "18px",
                        }}
                      >
                        Question 1
                      </Typography>
                    </Box>
                    <Box sx={{ pt: "80px" }}></Box>
                    <Box
                      sx={{
                        width: "44px",
                        height: "44px",
                        bgcolor: "#FFFFFF",
                        borderRadius: "6px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Avatar
                        src={plus}
                        sx={{ width: "24px", height: "24px" }}
                      ></Avatar>
                    </Box>
                  </Box>
                </Container>
              </Box>
            </Box>
          </Box>

          {/* BACKGROUND DECOR IMAGE (logo5) */}
          <Box
            component="img"
            src={logo5}
            alt="abstract background"
            sx={{
              position: "absolute",
              transform: "translate(-50%, -50%)",
              width: "380px",
              opacity: 0.9,
              zIndex: 0,
              pt: "1250px",
              pl: "230px",
            }}
          />
        </Container>
      </Box>
      
    </>
  );
}
