import React, { useEffect, useState } from "react";
import axios from "axios";
import * as Yup from "yup";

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
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import IconButtonMui from "@mui/material/IconButton";
import Link from "@mui/material/Link";


import profileImg from "../assets/logo/logo5.png";

export default function RegisterFormDialog({ open, onClose, onLoginClick }) {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .min(2, "First name must be at least 2 characters")
      .required("First name is required"),
    lastName: Yup.string()
      .min(2, "Last name must be at least 2 characters")
      .required("Last name is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm password is required"),
  });

  const initialValues = {
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
  };

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {

      setErrors({});
      setShowPassword(false);
      setShowConfirmPassword(false);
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

      // reset form values before submit (optional)
      setValues(initialValues);

      // Replace with your real API endpoint
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        values
      );

      setResponseMsg("Data submitted successfully ✅");
      console.log("Server Response:", response.data);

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
        setResponseMsg("Submission failed. Please try again.");
        console.error(err);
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
      {/* Fixed: no nested heading elements */}
      <DialogTitle sx={{ m: 0, p: 2 }}>
        Create account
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
          <Stack spacing={1} alignItems="center" sx={{ mb: 0 }}>
            <Avatar
              alt="Profile"
              src={profileImg}
              sx={{ width: 120, height: 120 }}
            />
          </Stack>

          <TextField
            label="First Name"
            name="firstName"
            value={values.firstName}
            onChange={handleChange}
            fullWidth
            margin="normal"
            error={Boolean(errors.firstName)}
            helperText={errors.firstName || ""}
          />

          <TextField
            label="Last Name"
            name="lastName"
            value={values.lastName}
            onChange={handleChange}
            fullWidth
            margin="normal"
            error={Boolean(errors.lastName)}
            helperText={errors.lastName || ""}
          />

          <FormControl
            variant="outlined"
            fullWidth
            margin="normal"
            error={Boolean(errors.password)}
          >
            <InputLabel htmlFor="password-outlined">Password</InputLabel>
            <OutlinedInput
              id="password-outlined"
              name="password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={handleChange}
              label="Password"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? "Hide password" : "Show password"}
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

          <FormControl
            variant="outlined"
            fullWidth
            margin="normal"
            error={Boolean(errors.confirmPassword)}
          >
            <InputLabel htmlFor="confirm-password-outlined">
              Confirm Password
            </InputLabel>
            <OutlinedInput
              id="confirm-password-outlined"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={values.confirmPassword}
              onChange={handleChange}
              label="Confirm Password"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowConfirmPassword((s) => !s)}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {errors.confirmPassword && (
              <FormHelperText>{errors.confirmPassword}</FormHelperText>
            )}
          </FormControl>

          {responseMsg && (
            <Typography
              variant="body2"
              sx={{
                color: responseMsg.includes("success")
                  ? "green"
                  : "error.main",
              }}
            >
              {responseMsg}
            </Typography>
          )}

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
            {loading ? "Registering..." : "Register"}
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 2, mb: 1 }}>
            Already have an account?{" "}
            <Link
              onClick={onLoginClick}
              variant="body2"
              underline="hover"
              sx={{
                color: "#3D8F81",
                fontWeight: 600,
                cursor: "pointer",
                "&:hover": { color: "#36746b" },
              }}
            >
              Login
            </Link>
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
