import React, { useState } from "react";
import axios from "axios";
import "../loginsignup.css";

export default function Login() {
  const [datainl, setdatainl] = useState({
    email: "",
    password: "",
  });

  const [action, setaction] = useState("login");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { email, password } = datainl;

      // Send POST request with credentials
      const response = await axios.post(
        "http://localhost:9000/ai/login",
        { email, password },
        { withCredentials: true }
      );


      const user = response.data?.user || response.data?.data?.user;

      if (!user || !user.id) {
        alert("User ID not found in response!");
        return;
      }

  

       
localStorage.setItem("userId", user.id);
localStorage.setItem("userEmail", user.email);

console.log("Saved to localStorage:", {
  id: localStorage.getItem("userId"),
  email: localStorage.getItem("userEmail"),
});

      alert("Login successful!");
      window.location.href = "/codedisplay";
    } catch (error) {
      console.error(
        "Login failed:",
        error.response?.data?.message || error.message
      );
      alert(error.response?.data?.message || "Login failed. Try again!");
    }
  };

  return (
    <>
      <form onSubmit={handleLogin}>
        <div className="main">
          <header>
            <h1>{action}</h1>
            <div className="underline"></div>
          </header>
          <div className="hero">
            <div className="first">
              <input
                type="email"
                placeholder="enter email"
                value={datainl.email}
                onChange={(e) =>
                  setdatainl({ ...datainl, email: e.target.value })
                }
              />
            </div>
            <div className="first">
              <input
                type="password"
                placeholder="enter password"
                value={datainl.password}
                onChange={(e) =>
                  setdatainl({ ...datainl, password: e.target.value })
                }
              />
            </div>
            <button type="submit" className="submit">
              LOGIN
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
