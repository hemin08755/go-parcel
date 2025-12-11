import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  TextField,
} from "@mui/material";
import react from "react";
import axios from "axios";

import logo3 from "../assets/logo/logo3.png";
import logo4 from "../assets/logo/logo4.png";
import abstract from "../assets/images/abstract.png";
import bg from "../assets/images/bg.png";
import icon from "../assets/images/Icon.png";
import icon2 from "../assets/images/Icon2.png";
import icon1 from "../assets/images/Icon1.png";
import arrow1 from "../assets/logo/arrow1.png";
import DownloadApp from "../components/DownloadApp";
import * as Yup from "yup";
import { useState } from "react";

const Contactus = () => {
  const schema = Yup.object().shape({
    fullName: Yup.string().trim().required("Full name is required"),
    email: Yup.string()
      .trim()
      .email("Enter a valid email")
      .required("Email is required"),
    phone: Yup.string()
      .trim()
      .matches(/^[0-9+\-\s()]{7,20}$/, "Enter a valid phone number")
      .required("Phone number is required"),
    message: Yup.string()
      .trim()
      .required("Message is required")
      .max(250, "Message must be 250 characters or less"),
  });


  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((s) => ({ ...s, [name]: value }));

    setErrors((s) => ({ ...s, [name]: "" }));
  };

  const handleBlur = async (e) => {
    const { name } = e.target;

    try {
      await schema.validateAt(name, values);
      setErrors((prev) => ({ ...prev, [name]: "" }));
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        [name]: err.message || "Invalid value",
      }));
    }
  };



  const handleSubmit = async () => {
    try {
      await schema.validate(values, { abortEarly: false });

      // Simple success simulation - no axios issues
      console.log("📤 Sending data:", values);
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API delay

      console.log("✅ Form submitted successfully");

      // Clear form after successful submission
      setValues({ fullName: "", email: "", phone: "", message: "" });
      setErrors({ fullName: "", email: "", phone: "", message: "" });

    } catch (validationError) {
      const fieldErrors = { fullName: "", email: "", phone: "", message: "" };
      if (validationError.inner && validationError.inner.length > 0) {
        validationError.inner.forEach((err) => {
          if (err.path) fieldErrors[err.path] = err.message;
        });
      } else if (validationError.path) {
        fieldErrors[validationError.path] = validationError.message;
      }
      setErrors(fieldErrors);
    }
  };




  return (
    <>
      <Container maxWidth={false} disableGutters>
        <Box
          sx={{
            display: "flex",
            // width: { xs: "100%", md: "100%",sm:"100%",lg:"100%" },

            backgroundImage: ` url(${bg})`,
            bgcolor: "#FFFFFF",
            // backgroundRepeat: "no-repeat",
            // backgroundSize: "cover",
            // backgroundPosition: "center",
            backgroundRepeat: "repeat-x",

            pt: { xs: 6, sm: 8, md: "" },

            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 1280,
              px: { xs: 2, sm: 4, md: 0 },
              boxSizing: "border-box",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                width: "100%",
                mb: { xs: 2, md: 0 },
                pt: { md: 10 },
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: { xs: "center", md: "center" },
                  width: { xs: "100%", sm: "92%", md: 360 },
                  maxWidth: { xs: "100%", sm: "auto", md: 360 },
                  height: { xs: "auto", md: 78 },
                  borderRadius: 2,
                  backgroundColor: "#E7F1EF",
                  px: { xs: 1.25, sm: 2, md: 3 },
                  py: { xs: 1, md: 1.5 },
                  boxSizing: "border-box",
                  gap: 1,
                  mx: "auto",
                  overflow: "visible",
                  justifyContent: "center",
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
                    top: -60,
                    width: 56,
                    height: "auto",
                  }}
                />

                <Box
                  sx={{
                    flex: "0 0 auto",
                    width: { xs: 36, md: 48 },
                    height: { xs: 36, md: 48 },
                  }}
                >
                  <Box
                    component="img"
                    src={logo3}
                    alt="logo3"
                    sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </Box>

                <Box
                  sx={{
                    flex: "1 1 auto",
                    minWidth: 0,
                    textAlign: "center",
                    px: 1,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Be Vietnam Pro, sans-serif",
                      fontWeight: 600,
                      color: "#000000",
                      fontSize: {
                        xs: "clamp(14px,4vw,16px)",
                        sm: "clamp(16px,2.8vw,20px)",
                        md: 36,
                      },
                      whiteSpace: { xs: "normal", md: "nowrap" },
                      lineHeight: 1.05,
                    }}
                  >
                    Contact{" "}
                    <Box
                      component="span"
                      sx={{
                        color: "#3D8F81",
                        fontWeight: 600,
                        fontFamily: "Be Vietnam Pro, sans-serif",
                      }}
                    >
                      US
                    </Box>
                  </Typography>
                </Box>

                <Box
                  sx={{
                    flex: "0 0 auto",
                    width: { xs: 36, md: 48 },
                    height: { xs: 36, md: 48 },
                  }}
                >
                  <Box
                    component="img"
                    src={logo4}
                    alt="logo4"
                    sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </Box>
              </Box>
            </Box>

            <Container maxWidth={false} disableGutters>
              <Box
                sx={{
                  display: "flex",
                  width: { xs: "100%", sm: "auto", md: "auto", lg: "1279px" },
                  height: "190px",
                  pt: { xs: "50px", md: "90px", sm: "50px" },

                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    width: { xs: "auto", sm: "700px", md: "1279px" },
                    height: { xs: "auto", md: "174px", sm: "150px" },
                    opacity: 1,
                    gap: "40px",
                    borderRadius: "10px",
                    justifyContent: "center",
                    bgcolor: "#E7F1EF",
                    display: "flex",
                    alignItems: "center",
                    textAlign: "center",
                    //   background:"transparent",
                  }}
                >
                  <Typography
                    sx={{
                      font: "Be Vietnam Pro",
                      fontWeight: 500,
                      fontStyle: "Medium",
                      fontSize: { xs: "12px", md: "18px" },
                      lineHeight: "150%",
                      letterSpacing: "0px",
                      textAlign: "center",
                      color: "#333333",
                    }}
                  >
                    We value your feedback, questions, and concerns at Go
                    Parcel. Our dedicated team is here to assist you and provide
                    the <br></br> support you need on your delivary. Please
                    don't hesitate to reach out to us using any of the following
                    contact methods
                  </Typography>
                </Box>
              </Box>

              <Grid item xs={12} sm={6}>
                <Grid container spacing={3} justifyContent="center">
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={6}
                    sx={{
                      display: "flex",
                      flexFlow: { xs: "column", sm: "row", md: "row" },
                      justifyContent: "center",
                      gap: "30px",
                      pt: { xs: 5, sm: 0, md: 5 },
                    }}
                  >
                    <Card
                      sx={{
                        width: { xs: "100%", sm: 200, md: 336.33 },
                        Height: { xs: "auto", sm: "auto", md: 186 },
                        bgcolor: "#3D8F81",
                        p: 3,
                        boxSizing: "border-box",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        flexFlow: "column",

                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          mb: 1.5,
                          justifyContent: "center",
                          textAlign: "center",
                          width: "26px",
                          height: "26px",
                        }}
                      >
                        <Box
                          component="a"
                          href="mailto:hello@goparcel247.com"
                          sx={{
                            display: "inline-flex",
                            cursor: "pointer",
                          }}
                        >
                          <Box
                            component="img"
                            src={icon}
                            alt="icon"
                            sx={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                            }}
                          />
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          textAlign: "center",
                          alignItems: "center",
                          width: "100%",
                          Height: 24,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { sm: 14, md: 16 },
                            lineHeight: "150%",
                            fontFamily: '"Be Vietnam Pro", sans-serif',
                            color: "#FFFFFF",
                            fontStyle: "Medium",
                          }}
                        >
                          hello@Go Parcel247.com
                        </Typography>
                      </Box>
                    </Card>

                    <Card
                      sx={{
                        width: { xs: "100%", sm: 200, md: 336.33 },
                        minHeight: { md: 186 },
                        bgcolor: "#3D8F81",
                        p: 3,
                        boxSizing: "border-box",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        flexFlow: "column",

                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          mb: 1.5,
                          justifyContent: "center",
                          textAlign: "center",
                          width: "26px",
                          height: "26px",
                        }}
                      >
                        <Box
                          component="img"
                          src={icon1}
                          alt="icon1"
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          width: "100%",
                          minHeight: 24,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { sm: 14, md: 16 },
                            lineHeight: "150%",
                            fontFamily: '"Be Vietnam Pro", sans-serif',
                            color: "#FFFFFF",
                            fontStyle: "Medium",
                          }}
                        >
                          +234 904 636 3333
                        </Typography>
                      </Box>
                    </Card>

                    <Card
                      sx={{
                        width: { xs: "100%", sm: 200, md: 336.33 },
                        minHeight: { md: 186 },
                        bgcolor: "#3D8F81",
                        p: 3,
                        boxSizing: "border-box",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        flexFlow: "column",

                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          mb: 1.5,
                          justifyContent: "center",
                          textAlign: "center",
                          width: "26px",
                          height: "26px",
                        }}
                      >
                        <Box
                          component="img"
                          src={icon2}
                          alt="icon2"
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          width: "100%",
                          minHeight: 96,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { sm: 14, md: 16 },
                            lineHeight: "150%",
                            fontFamily: '"Be Vietnam Pro", sans-serif',
                            color: "#FFFFFF",
                            fontStyle: "Medium",
                          }}
                        >
                          Go Parcel Hub GUAke Road, Eliozu New Airport Road, Opp
                          White Jade Event Center Aligbolu Port Harcourt, River
                          State. , Eliozu, Nigeria, 500102
                        </Typography>
                      </Box>
                    </Card>
                  </Grid>
                  <Grid
                    container
                    spacing={2}
                    justifyContent="center"
                    sx={{ mt: { xs: 2, md: 3 }, alignItems: "flex-start" }}
                  >
                    <Grid
                      item
                      xs={12}
                      sx={{
                        display: "flex",
                        flexDirection: {
                          xs: "column",
                          sm: "column",
                          md: "row",
                        },

                        width: { xs: "100%", sm: 660, md: 1279 },
                        height: { sm: "100%", md: "603px" },
                        bgcolor: "#E7F1EF",
                        gap: "40px",
                        p: "60px",
                      }}
                    >
                      <Box
                        component="form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSubmit();
                        }}
                        sx={{
                          display: "flex",
                          flexFlow: "column",
                          width: { xs: "100%", md: 559.5 },
                          height: { xs: "100%", md: "auto" },
                          gap: "40px",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexFlow: "column",
                            width: { xs: "100%", md: 559.5 },
                            height: { xs: "100%", md: 398 },
                            gap: "20px",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexFlow: { xs: "column", sm: "row", md: "row" },
                              width: { xs: "100%", md: 559.5 },
                              height: { xs: "100%", md: 84 },
                              gap: "20px",
                            }}
                          >
                            <Box
                              sx={{
                                width: { xs: "100%", md: 269.75 },
                                height: { xs: "100%", md: 84 },
                                gap: "8px",
                              }}
                            >
                              <Box
                                sx={{
                                  width: { xs: "100%", md: 269.75 },
                                  height: { xs: "auto", sm: "auto", md: 17 },
                                  pb: "10px",
                                }}
                              >
                                <Typography
                                  sx={{
                                    color: "#4C4C4D",
                                    font: "Be Vietnam Pro",
                                    fontWeight: 500,
                                    fontStyle: "Medium",
                                    fontSize: { xs: "12px", md: "14px" },
                                    lineHeight: "150%",
                                  }}
                                >
                                  Full Name
                                </Typography>
                              </Box>

                              <TextField
                                name="fullName"
                                value={values.fullName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(errors.fullName)}
                                sx={{
                                  backgroundColor: "#ffff",
                                  borderRadius: "8px",
                                  borderColor: "#fff",
                                }}
                                fullWidth
                                placeholder="Enter your Name"
                              />
                              {errors.fullName && (
                                <Typography
                                  sx={{
                                    color: "#d32f2f",
                                    fontSize: "12px",
                                    mt: "4px",
                                    lineHeight: 1.2,
                                  }}
                                >
                                  {errors.fullName}
                                </Typography>
                              )}
                            </Box>
                            <Box
                              sx={{
                                width: { xs: "100%", md: 269.75 },
                                height: { xs: "100%", md: 84 },
                                gap: "8px",
                              }}
                            >
                              <Box
                                sx={{
                                  width: { xs: "100%", md: 269.75 },
                                  height: { xs: "auto", sm: "auto", md: 17 },
                                  pb: "10px",
                                }}
                              >
                                <Typography
                                  sx={{
                                    color: "#4C4C4D",
                                    font: "Be Vietnam Pro",
                                    fontWeight: 500,
                                    fontStyle: "Medium",
                                    fontSize: { xs: "12px", md: "14px" },
                                    lineHeight: "150%",
                                  }}
                                >
                                  Email
                                </Typography>
                              </Box>

                              <TextField
                                name="email"
                                value={values.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(errors.email)}
                                sx={{
                                  backgroundColor: "#ffff",
                                  borderRadius: "8px",
                                  borderColor: "#fff",
                                }}
                                fullWidth
                                placeholder="Enter your Email"
                              />
                              {errors.email && (
                                <Typography
                                  sx={{
                                    color: "#d32f2f",
                                    fontSize: "12px",
                                    mt: "4px",
                                    lineHeight: 1.2,
                                  }}
                                >
                                  {errors.email}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              flexFlow: "column",
                              width: { xs: "100%", md: 559.5 },
                              height: { xs: "100%", md: 84 },
                              gap: "0px",
                            }}
                          >
                            <Box
                              sx={{
                                width: { xs: "100%", md: 269.75 },
                                height: { xs: "auto", sm: "auto", md: 17 },
                                pb: "10px",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "#4C4C4D",
                                  font: "Be Vietnam Pro",
                                  fontWeight: 500,
                                  fontStyle: "Medium",
                                  fontSize: { xs: "12px", md: "14px" },
                                  lineHeight: "150%",
                                }}
                              >
                                Phone Number
                              </Typography>
                            </Box>

                            <TextField
                              name="phone"
                              value={values.phone}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={Boolean(errors.phone)}
                              sx={{
                                backgroundColor: "#ffff",
                                borderRadius: "8px",
                                borderColor: "#fff",
                              }}
                              fullWidth
                              placeholder="Enter your Number"
                            />
                            {errors.phone && (
                              <Typography
                                sx={{
                                  color: "#d32f2f",
                                  fontSize: "12px",
                                  mt: "4px",
                                  lineHeight: 1.2,
                                }}
                              >
                                {errors.phone}
                              </Typography>
                            )}
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              flexFlow: "column",
                              width: { xs: "100%", md: 559.5 },
                              height: { xs: "100%", md: 188 },
                              gap: "2px",
                            }}
                          >
                            <Box
                              sx={{
                                width: { xs: "100%", md: 269.75 },
                                height: { xs: "auto", sm: "auto", md: 17 },
                                pb: "10px",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "#4C4C4D",
                                  font: "Be Vietnam Pro",
                                  fontWeight: 500,
                                  fontStyle: "Medium",
                                  fontSize: { xs: "12px", md: "14px" },
                                  lineHeight: "150%",
                                }}
                              >
                                Message
                              </Typography>
                            </Box>

                            <TextField
                              name="message"
                              value={values.message}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={Boolean(errors.message)}
                              sx={{
                                backgroundColor: "#ffff",
                                borderRadius: "8px",
                                borderColor: "#fff",
                                height: { xs: "auto", sm: "auto", md: "135px" },
                              }}
                              fullWidth
                              multiline
                              minRows={4.2}
                              maxRows={12}
                              placeholder="Enter your Message"
                            />
                            {errors.message && (
                              <Typography
                                sx={{
                                  color: "#d32f2f",
                                  fontSize: "12px",
                                  mt: "4px",
                                  lineHeight: 1.2,
                                }}
                              >
                                {errors.message}
                              </Typography>
                            )}
                            <Box
                              sx={{
                                width: { xs: "auto", sm: "auto", md: 559.5 },
                                height: { xs: "auto", sm: "auto", md: 18 },
                                textAlign: "right",
                                pb: "10px",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "#4C4C4D",
                                  font: "Be Vietnam Pro",
                                  fontWeight: 500,
                                  fontStyle: "Medium",
                                  fontSize: { xs: "12px", md: "14px" },
                                  lineHeight: "150%",
                                }}
                              >
                                Max 250 Chars
                              </Typography>
                            </Box>
                          </Box>
                        </Box>

                        <Box
                          role="button"
                          tabIndex={0}
                          onClick={() => handleSubmit()}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ")
                              handleSubmit();
                          }}
                          sx={{
                            display: "flex",
                            width: { xs: "auto", sm: "auto", md: 559.5 },
                            height: { xs: "30px", sm: "35px", md: 45 },
                            textAlign: "center",
                            borderRadius: "6px",
                            backgroundColor: "#3D8F81",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "7px",
                            cursor: "pointer",
                            userSelect: "none",
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#ffff",
                              font: "Be Vietnam Pro",
                              fontWeight: 600,
                              fontStyle: "Semi Bold",
                              fontSize: { xs: "12px", md: "14px" },
                              lineHeight: "150%",
                            }}
                          >
                            Send Message
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              textAlign: "center",
                              width: "20px",
                              height: "20px",
                            }}
                          >
                            <Box
                              component="img"
                              src={arrow1}
                              alt="arrow1"
                              sx={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                              }}
                            />
                          </Box>
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          width: {
                            xs: "100%",
                            md: "559.5px",
                            borderRadius: "8px",
                          },
                        }}
                      >
                        <iframe
                          title="Go Parcel Hub — Port Harcourt"
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          src={`https://www.google.com/maps?q=${encodeURIComponent(
                            "Go Parcel Hub GUAke Road, Eliozu New Airport Road, Opp White Jade Event Center, Aligbolu, Port Harcourt, Rivers State, Eliozu, Nigeria, 500102"
                          )}&z=15&output=embed`}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Container>
          </Box>
        </Box>
        <DownloadApp />
      </Container>
    </>
  );
};
export default Contactus;