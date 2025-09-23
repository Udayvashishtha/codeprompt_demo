// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default function ProtectedRoute({ children }) {
  const [isAuth, setIsAuth] = useState(null); // null = loading

  useEffect(() => {
  const checkAuth = async () => {
    try {
      const res = await axios.get("http://localhost:9000/ai/profile", { withCredentials: true });
      setIsAuth(!!res.data.data.user);
    } catch {
      setIsAuth(false);
    }
  };
  checkAuth();
}, []);


  if (isAuth === null) return <p>Loading...</p>; // still checking

  if (!isAuth) return <Navigate to="/login" replace />;

  return children; // render the protected component
}
