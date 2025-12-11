// src/components/AuthModalManager.jsx
import React, { useState } from "react";
import Login from "./Login";  // Your login component path
import RegisterFormDialog from "./RegisterFormDialog";  // Your register component path

export default function AuthModalManager() {
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [isRegisterOpen, setRegisterOpen] = useState(false);

  const openLogin = () => {
    setRegisterOpen(false);
    setLoginOpen(true);
  };

  const openRegister = () => {
    setLoginOpen(false);
    setRegisterOpen(true);
  };

  const closeAll = () => {
    setLoginOpen(false);
    setRegisterOpen(false);
  };

  return (
    <>
      <Login
        open={isLoginOpen}
        onClose={closeAll}
        onOpenRegister={openRegister}  // NEW: Pass this prop
      />
      <RegisterFormDialog
        open={isRegisterOpen}
        onClose={closeAll}
        onOpenLogin={openLogin}  // NEW: Pass this prop
      />
    </>
  );
}
