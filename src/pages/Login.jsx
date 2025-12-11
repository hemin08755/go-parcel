// src/components/LoginFormDialog.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import * as Yup from "yup";
import Link from "@mui/material/Link";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import FormHelperText from "@mui/material/FormHelperText";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import IconButtonMui from "@mui/material/IconButton";
import SignUp from "../pages/SignUp.jsx";


// same image as register dialog
import profileImg from "../assets/logo/logo5.png";

export default function Login({ open, onClose, onSignupClick }) {




  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const initialValues = { email: "", password: "" };

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {
      setValues(initialValues);
      setErrors({});
      setShowPassword(false);
      setLoading(false);
      setResponseMsg("");
    }
  }, [open]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    try {
      await validationSchema.validateAt(name, { ...values, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: "" }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, [name]: err.message }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      setLoading(true);

      // 🔹 API call (replace with your real login endpoint)
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        values
      );

      console.log("Login Response:", response.data);
      setResponseMsg("Login successful ✅");

      // reset fields after successful login
      setValues(initialValues);

      setTimeout(() => {
        setLoading(false);
        onClose?.();
      }, 800);
    } catch (err) {
      setLoading(false);
      if (err.inner) {
        const formErrors = {};
        err.inner.forEach((error) => {
          formErrors[error.path] = error.message;
        });
        setErrors(formErrors);
      } else {
        console.error(err);
        setResponseMsg("Login failed. Please try again.");
      }
    }
  };

  return (
    <Dialog
      open={Boolean(open)}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(6px)",
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: 2,
          overflow: "visible",
        },
      }}
    >
      <DialogTitle sx={{ m: 0, p: 2 }}>
        <Typography variant="h6">Login</Typography>
        <IconButtonMui
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButtonMui>
      </DialogTitle>

      <DialogContent>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
            pt: 1,
          }}
        >
          {/* Avatar same as Register */}
          <Stack spacing={1} alignItems="center" sx={{ mb: 0 }}>
            <Avatar
              alt="Profile"
              src={profileImg}
              sx={{ width: 120, height: 120 }}
            />
          </Stack>

          {/* Email */}
          <TextField
            label="Email"
            name="email"
            value={values.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            error={Boolean(errors.email)}
            helperText={errors.email || ""}
          />

          {/* Password */}
          <FormControl
            variant="outlined"
            fullWidth
            margin="normal"
            error={Boolean(errors.password)}
          >
            <InputLabel htmlFor="login-password-outlined">Password</InputLabel>
            <OutlinedInput
              id="login-password-outlined"
              name="password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={handleChange}
              label="Password"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((s) => !s)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {errors.password && (
              <FormHelperText>{errors.password}</FormHelperText>
            )}
          </FormControl>

          {/* Response message */}
          {responseMsg && (
            <Typography
              variant="body2"
              sx={{
                color: responseMsg.includes("successful")
                  ? "green"
                  : "error.main",
              }}
            >
              {responseMsg}
            </Typography>
          )}

          {/* Submit button - same styles as Register */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            sx={{
              mt: 1,
              backgroundColor: "#3D8F81",
              "&:hover": { backgroundColor: "#36746b" },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 2, mb: 1 }}>
            Don’t have an account?{" "}
            <Link
              onClick={onSignupClick}
              underline="hover"
              sx={{ color: "#3D8F81", fontWeight: 600, cursor: "pointer" }}
            >
              Sign Up
            </Link>
          </Typography>
        </Box>
      </DialogContent>

    </Dialog>
  );
}