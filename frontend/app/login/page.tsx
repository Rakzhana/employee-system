"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../globals.css";

const API = "http://127.0.0.1:8000/api";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const login = async () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    // ADMIN LOGIN
    if (username === "admin" && password === "admin123") {
      localStorage.clear();
      sessionStorage.clear();

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userType", "admin");

      router.push("/admin");
      return;
    }

    try {
      const res = await axios.get(`${API}/credentials/`);

      const matchedUser = res.data.find(
        (user: any) =>
          user.name === username && user.password === password
      );

      if (!matchedUser) {
        alert("Invalid username or password");
        return;
      }

      localStorage.clear();
      sessionStorage.clear();

      if (rememberMe) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userType", "user");
      } else {
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("userType", "user");
      }

      router.push("/rfq");
    } catch (error) {
      alert("Backend not connected");
      console.log(error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Login</h1>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value.replace(/[^A-Za-z\s]/g, ""))
          }
        />

        {/* Password Field with Eye Icon */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="login-options">
          <label className="remember-me">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            className="forgot-btn"
            onClick={() =>
              alert("Please contact admin to reset your password.")
            }
          >
            Forgot Password?
          </button>
        </div>

        <button className="login-btn" onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}