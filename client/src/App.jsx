// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import Register from "./pages/register";
import Login from "./pages/Login";
import Codedisplay from "./pages/codedisplay";
import Archive from "../src/pages/archive.jsx";  // ✅ Import Archive
import ProtectedRoute from "./components/Protectedroute"; // exact same casing as the file
import PreciseActiveTokenTracker from "./components/PreciseActiveTokenTracker.jsx";
import Home from "./pages/home";
function App() {


  return (
    <>
    <PreciseActiveTokenTracker />
    <Routes>
           
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
       
      {/* Protected routes */}
      <Route
        path="/codedisplay"
        element={
          <ProtectedRoute>
            <Codedisplay />
          </ProtectedRoute>
        }
      />
<Route
        path="/archive"
        element={
          <ProtectedRoute>
            <Archive />
          </ProtectedRoute>
        }
      />
    </Routes>
    </>
  );
}

export default App;
