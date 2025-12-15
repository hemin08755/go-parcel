import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import x from "../../assets/logo/x.png";
import plus from "../../assets/logo/plus.png";
import logo5 from "../../assets/logo/logo5.png";

export default function FAQSection() {
  const [expanded, setExpanded] = useState("panel1");

  const handleChange = (panel) => (_event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <>
      {/* FAQ MAIN SECTION */}
      <Box
        sx={{
          width: "100%",
          bgcolor: "#FFFFFF",
          pb: "80px",
          mx: "auto",
        }}
      >
        <Container
          sx={{
            width: { xs: "100%", lg: "1280px", md: "950px" },
            height: { xs: "100%", md: "450px" },
            borderRadius: "12px",
            bgcolor: "#FFFFFF",
            position: "relative",
            px: { xs: 2, md: 0 },
          }}
        >
          <Grid
            container
            spacing={{ xs: 4, md: 6 }}
            sx={{
              width: "100%",
              flexWrap: { xs: "wrap", md: "nowrap" },
            }}
          >
            {/* LEFT TEXT BLOCK */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  width: "100%",
                }}
              >
                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: 600,
                    fontSize: { xs: "28px", md: "38px" },
                    lineHeight: "120%",
                    textAlign: "left",
                  }}
                >
                  Frequently Asked
                  <br />
                  Questions
                </Typography>

                <Typography
                  sx={{
                    font: "Be Vietnam Pro",
                    fontWeight: 600,
                    fontSize: "16px",
                    lineHeight: "120%",
                    textAlign: "left",
                    pt: "10px",
                  }}
                >
                  Still you have any questions? Contact our Team via{" "}
                  <span
                    style={{
                      textDecoration: "underline",
                      color: "#719dd8ff",
                    }}
                  >
                    support@Go Parcel.com
                  </span>
                </Typography>

                <Box sx={{ pt: "40px" }}>
                  <Button
                    sx={{
                      display: "flex",
                      flexFlow: "row",
                      width: "150px",
                      height: "45px",
                      borderRadius: "6px",
                      p: "12px 16px",
                      gap: "8px",
                      bgcolor: "#3D8F81",
                      textTransform: "none",
                    }}
                  >
                    <Typography
                      sx={{
                        font: "Be Vietnam Pro",
                        fontWeight: 500,
                        fontSize: "14px",
                        color: "#FFFFFF",
                      }}
                    >
                      Check All FAQS
                    </Typography>
                  </Button>
                </Box>
              </Box>
            </Grid>

            {/* RIGHT – FAQ ACCORDIONS */}
            <Grid
              size={{ xs: 12, md: 7 }}
              sx={{
                position: "relative",
                zIndex: 2, // keep above background
              }}
            >
              <Box
                sx={{
                  width: "100%",
                }}
              >
                {/* ========= ACCORDION 1 ========= */}
                <Accordion
                  expanded={expanded === "panel1"}
                  onChange={handleChange("panel1")}
                  disableGutters
                  sx={{
                    bgcolor: "#B6D5D0",
                    borderRadius: "6px",
                    boxShadow: "none",
                    mb: 3,
                    "&:before": { display: "none" },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "#FFFFFF",
                          borderRadius: "6px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Avatar
                          src={expanded === "panel1" ? x : plus}
                          sx={{ width: 18, height: 18 }}
                        />
                      </Box>
                    }
                    sx={{
                      px: 3,
                      py: 2,
                      borderBottom: "1px solid rgba(0,0,0,0.1)",
                      minHeight: "unset",
                      "& .MuiAccordionSummary-content": {
                        margin: 0,
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        font: "Be Vietnam Pro",
                        fontWeight: 500,
                        fontSize: "18px",
                        textAlign: "left",
                      }}
                    >
                      Question 1
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      px: 3,
                      py: 2.5,
                    }}
                  >
                    <Typography
                      sx={{
                        textAlign: "left",
                        font: "Be Vietnam Pro",
                        fontSize: "14px",
                      }}
                    >
                      Lorem ipsum dolor sit amet consectetur. Tempus tincidunt
                      etiam eget elit id imperdiet et. Cras eu sit dignissim
                      lorem nibh et. Ac cum eget habitasse in velit fringilla
                      feugiat senectus in.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                {/* ========= ACCORDION 2 ========= */}
                <Accordion
                  expanded={expanded === "panel2"}
                  onChange={handleChange("panel2")}
                  disableGutters
                  sx={{
                    bgcolor: "#B6D5D0",
                    borderRadius: "6px",
                    boxShadow: "none",
                    mb: 3,
                    "&:before": { display: "none" },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "#FFFFFF",
                          borderRadius: "6px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Avatar
                          src={expanded === "panel2" ? x : plus}
                          sx={{ width: 18, height: 18 }}
                        />
                      </Box>
                    }
                    sx={{
                      px: 3,
                      py: 2,
                      borderBottom: "1px solid rgba(0,0,0,0.1)",
                      minHeight: "unset",
                      "& .MuiAccordionSummary-content": {
                        margin: 0,
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        font: "Be Vietnam Pro",
                        fontWeight: 500,
                        fontSize: "18px",
                        textAlign: "left",
                      }}
                    >
                      Question 2
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      px: 3,
                      py: 2.5,
                    }}
                  >
                    <Typography
                      sx={{
                        textAlign: "left",
                        font: "Be Vietnam Pro",
                        fontSize: "14px",
                      }}
                    >
                      Lorem ipsum dolor sit amet consectetur. Tempus tincidunt
                      etiam eget elit id imperdiet et. Cras eu sit dignissim
                      lorem nibh et.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                {/* ========= ACCORDION 3 ========= */}
                <Accordion
                  expanded={expanded === "panel3"}
                  onChange={handleChange("panel3")}
                  disableGutters
                  sx={{
                    bgcolor: "#B6D5D0",
                    borderRadius: "6px",
                    boxShadow: "none",
                    "&:before": { display: "none" },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "#FFFFFF",
                          borderRadius: "6px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Avatar
                          src={expanded === "panel3" ? x : plus}
                          sx={{ width: 18, height: 18 }}
                        />
                      </Box>
                    }
                    sx={{
                      px: 3,
                      py: 2,
                      borderBottom: "1px solid rgba(0,0,0,0.1)",
                      minHeight: "unset",
                      "& .MuiAccordionSummary-content": {
                        margin: 0,
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        font: "Be Vietnam Pro",
                        fontWeight: 500,
                        fontSize: "18px",
                        textAlign: "left",
                      }}
                    >
                      Question 3
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      px: 3,
                      py: 2.5,
                    }}
                  >
                    <Typography
                      sx={{
                        textAlign: "left",
                        font: "Be Vietnam Pro",
                        fontSize: "14px",
                      }}
                    >
                      Lorem ipsum dolor sit amet consectetur. Tempus tincidunt
                      etiam eget elit id imperdiet et. Cras eu sit dignissim
                      lorem nibh et.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Grid>
          </Grid>

          {/* BACKGROUND DECOR IMAGE (logo5) */}
          <Box
            component="img"
            src={logo5}
            alt="abstract background"
            sx={{
              position: "absolute",
              top: "115%",
              left: "15%",
              transform: "translate(-50%, -50%)",
              width: "380px",
              opacity: { xs: 0, md: 0.9 },
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
        </Container>
      </Box>
    </>
  );
}
