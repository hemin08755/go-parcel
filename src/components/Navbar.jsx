import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Typography,
  Grid,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import logo1 from "../assets/logo/logo1.png";
import SignUp from "../pages/SignUp.jsx";
import Login from "../pages/Login.jsx";
import { useNavigate } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Become A Driver", path: "/BecomeADriver" },
  { label: "About Us", path: "/about" },
  { label: "Career", path: "/career" },
  { label: "Contact", path: "/contactus" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [signupOpen, setSignupOpen] = React.useState(false);
  const [loginOpen, setLoginOpen] = React.useState(false);
  const navigate = useNavigate();


  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const openSignup = () => setSignupOpen(true);
  const closeSignup = () => setSignupOpen(false);
  const openLogin = () => setLoginOpen(true);
  const closeLogin = () => setLoginOpen(false);

  const switchToLogin = () => {
    setSignupOpen(false);   // close signup
    setLoginOpen(true);     // open login
  };

  const switchToSignup = () => {
    setLoginOpen(false);    // close login
    setSignupOpen(true);    // open signup
  };

  return (
    <>
      {/* MAIN NAVBAR WRAPPER */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
          position: "sticky",
          top: 0,
          zIndex: (theme) => theme.zIndex.appBar + 1,
          bgcolor: "#FFFFFF",
        }}
      >
        {/* CENTERED CONTENT (MAX 1280PX) */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "1280px",
            px: { xs: 2, sm: 3, md: 6 },
            py: "10px",
          }}
        >
          <Grid
            container
            alignItems="center"
            justifyContent="space-between"
            columns={12}
            wrap="nowrap"
          >
            {/* LOGO – LEFT (ALL SCREENS) */}
            <Grid
              item
              xs={6}
              sm={6}
              md={3}
              lg={3}
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <Box
                component={Link}
                to="/"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <Box
                  component="img"
                  src={logo1}
                  alt="GoParcel"
                  sx={{
                    width: { xs: "90px", md: "120px" },
                    cursor: "pointer",
                  }}
                />
              </Box>
            </Grid>

            {/* NAV LINKS – CENTER (DESKTOP / TABLET ONLY) */}
            <Grid
              item
              xs={0}
              md={6}
              lg={6}
              sx={{
                display: { xs: "none", md: "flex" },
                justifyContent: "center",
              }}
            >
              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  display: "flex",
                  gap: { md: "24px", lg: "35px" },
                  margin: 0,
                  padding: 0,
                }}
              >
                {navLinks.map((link, index) => (
                  <Typography
                    key={index}
                    component={Link}
                    to={link.path}
                    sx={{
                      textDecoration: "none",
                      color: "#000000",
                      fontWeight: 600,
                      fontSize: "15px",
                      font: "Be Vietnam Pro",
                      gap: "10px",
                      alignItems: "center",
                      display: "flex",
                      justifyContent: "center",
                      width: "125px",
                      height: "50px",


                      "&:hover": {
                        backgroundColor: "#6DA2A1",
                        alignItems: "center",
                        display: "flex",
                        justifyContent: "center",
                        color: "#ffffff",
                        borderRadius: "6px",
                        width: "125px",
                        height: "50px",
                        display: "inline-flex",
                        alignItems: "center",
                        transition: "color 180ms",
                      },
                    }}
                  >
                    {link.label}
                  </Typography>

                ))}
              </Box>
            </Grid>

            {/* RIGHT – BUTTONS (DESKTOP) + MENU ICON (MOBILE) */}
            <Grid
              item
              xs={6}
              sm={6}
              md={3}
              lg={3}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "16px",
              }}
            >
              {/* MOBILE MENU ICON */}
              <IconButton
                onClick={handleDrawerToggle}
                sx={{
                  display: { xs: "flex", md: "none" },
                }}
              >
                <MenuIcon sx={{ fontSize: 30, color: "#3D8F81" }} />
              </IconButton>

              {/* DESKTOP BUTTONS */}
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <Button
                  variant="text"
                  onClick={openSignup}
                  sx={{
                    color: "#262626",
                    textTransform: "none",
                    fontWeight: 600,
                    font: "Be Vietnam Pro",
                    fontSize: "15px",
                    height: "45px",
                    width: "87px",
                    "&:hover": {
                      backgroundColor: "#3D8F81",
                      color: "#ffffff",
                      borderRadius: "6px",
                    },
                  }}
                >
                  Sign Up
                </Button>

                <Button
                  onClick={openLogin}
                  variant="text"
                  sx={{
                    color: "#262626",
                    font: "Be Vietnam Pro",
                    fontSize: "15px",
                    textTransform: "none",
                    fontWeight: 600,
                    height: "45px",
                    width: "87px",
                    "&:hover": {
                      backgroundColor: "#3D8F81",
                      color: "#ffffff",
                      borderRadius: "6px",
                    },
                  }}
                >
                  Login
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* MOBILE DRAWER (LEFT SIDE) */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: { width: 260, bgcolor: "#FFFFFF" },
        }}
      >
        {/* Drawer Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            py: 2,
            borderBottom: "1px solid #e0e0e0",
          }}
        >
          <Box component="img" src={logo1} alt="logo" sx={{ width: 100, height: "auto" }} />
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Drawer Links */}
        <List sx={{ px: 1 }}>
          {navLinks.map((link, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton component={Link} to={link.path} onClick={handleDrawerToggle}>
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    font: "Be Vietnam Pro",
                    fontSize: 15,
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 1 }} />

        {/* Drawer Buttons */}
        <Box sx={{ px: 2, py: 2 }}>
          <Button
            fullWidth
            variant="text"
            onClick={() => {
              handleDrawerToggle();
              openSignup();
            }}
            sx={{
              color: "#262626",
              font: "Be Vietnam Pro",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#357a6f",
                color: "#ffffff",
              },
            }}
          >
            Sign Up
          </Button>

          <Button
            fullWidth
            onClick={openLogin}
            variant="text"
            sx={{
              color: "#262626",
              font: "Be Vietnam Pro",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#357a6f",
                color: "#ffffff",
              },
            }}
          >
            Login
          </Button>
        </Box>
      </Drawer>

      {/* Register Dialog rendered and controlled here */}
      {signupOpen && (
        <SignUp
          open={signupOpen}
          onClose={closeSignup}
          onLoginClick={switchToLogin}   // NEW PROP
        />
      )}

      {loginOpen && (
        <Login
          open={loginOpen}
          onClose={closeLogin}
          onSignupClick={switchToSignup} // NEW PROP
        />
      )}


    </>
  );
}

