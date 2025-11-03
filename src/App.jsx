import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import LandingPage from "./pages/LandingPage.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import VerifyEmail from "./email/VerifyEmail.jsx";
import VerificationSuccess from "./email/VerificationSuccess.jsx";
import VerificationFailed from "./email/VerificationFailed.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />}/>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/verify" element={<VerifyEmail />} /> 
          <Route path="/verification-success" element={<VerificationSuccess />} />
          <Route path="/verification-failed" element={<VerificationFailed />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
