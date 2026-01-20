import React from "react";
import Login from "./Login";
import SignUp from "./Signup";
import Form from "./Form";
import Display from "./Display";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* FORM PAGE */}
        <Route path="/form" element={<Form />} />

        {/* DISPLAY PAGE */}
        <Route path="/display" element={<Display />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
