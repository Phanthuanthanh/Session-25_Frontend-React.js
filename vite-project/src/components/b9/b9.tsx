

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./Register.jsx";
import Login from "./Login.jsx";

function B9() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
  <Route path="/home" element={<h1 style={{textAlign:'center',marginTop:40,fontSize:32}}>Welcome to Home</h1>} />
  <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default B9;
