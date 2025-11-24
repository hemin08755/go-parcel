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
import bg from "../assets/images/bg.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Become A Driver", path: "/driver" },
  { label: "About Us", path: "/about" },
  { label: "Career", path: "/career" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <>
      {/* NAVBAR */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundImage: `url(${bg})`,
          px: { xs: "20px", md: "60px" },
          py: "10px",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          spacing={{ xs: 2, md: 30 }}
        >

          {/* MOBILE LEFT SIDE → MENU ICON */}
          <Grid
            item
            xs={6}
            md="auto"
            sx={{
              display: { xs: "flex", md: "none" },
              justifyContent: "flex-start",
            }}
          >
            <IconButton onClick={handleDrawerToggle}>
              <MenuIcon sx={{ fontSize: 30, color: "#3D8F81" }} />
            </IconButton>
          </Grid>

          {/* DESKTOP LEFT: LOGO */}
          <Grid
            item
            xs={6}
            md="auto"
            sx={{
              textAlign: { xs: "end", md: "left" },
              display: "flex",
              pl: {xs:"125px", md:"0"},
              justifyContent: { xs: "flex-end", md: "flex-start" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                component="img"
                src={logo1}
                alt="GoParcel"
                sx={{
                  width: { xs: "90px", md: "120px" }, // mobile visible logo
                  cursor: "pointer",
                }}
              />
            </Box>
          </Grid>

          {/* MIDDLE LINKS (Desktop Only) */}
          <Grid
            item
            xs={12}
            md="auto"
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: { md: "center" },
            }}
          >
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                display: "flex",
                gap: "35px",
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
                    fontWeight: 500,
                    fontSize: "15px",
                    fontFamily: "Be Vietnam Pro",
                    "&:hover": { color: "#3D8F81" },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* DESKTOP RIGHT BUTTONS */}
          <Grid
            item
            xs={12}
            md="auto"
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
              gap: "20px",
            }}
          >
            <Button
              sx={{
                borderColor: "#3D8F81",
                color: "#262626",
                textTransform: "none",
                fontWeight: 600,
                fontFamily: "Be Vietnam Pro",
                fontSize: "15px",
              }}
            >
              Sign Up
            </Button>

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#3D8F81",
                borderRadius: "6px",
                height: "45px",
                width: "87px",
                textTransform: "none",
                fontWeight: 500,
                px: "24px",
              }}
            >
              Login
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* MOBILE DRAWER (Left Side) */}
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
          <Box
            component="img"
            src={logo1}
            alt="logo"
            sx={{ width: 100, height: "auto" }}
          />

          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Drawer Links */}
        <List sx={{ px: 1 }}>
          {navLinks.map((link, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton
                component={Link}
                to={link.path}
                onClick={handleDrawerToggle}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontFamily: "Be Vietnam Pro",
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
          <Button fullWidth sx={{ mb: 1 }}>Sign Up</Button>
          <Button fullWidth variant="contained">Login</Button>
        </Box>
      </Drawer>
    </>
  );
}
