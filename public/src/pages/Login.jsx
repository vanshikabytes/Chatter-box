import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import styled from "styled-components";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Logo from "../assets/mylogo.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { loginRoute } from "../utils/APIRoutes";
import SocialLoginButtons from "../components/SocialLoginButtons";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const toastOptions = {
    position: "bottom-right",
    autoClose: 5000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleValidation = () => {
    const { username, password } = formData;
    if (!username || username.length < 3) {
      toast.error("Username must be at least 3 characters.", toastOptions);
      return false;
    }
    if (!password || password.length < 6) {
      toast.error("Password must be at least 6 characters.", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!handleValidation()) return;

    setLoading(true);
    try {
      const { data } = await axios.post(loginRoute, formData);
      if (!data.status) {
        toast.error(data.msg, toastOptions);
      } else {
        localStorage.setItem(
          process.env.REACT_APP_LOCALHOST_KEY,
          JSON.stringify(data.user)
        );
        navigate("/");
      }
    } catch (error) {
      if (error.response && error.response.data && error.response.data.msg) {
        toast.error(error.response.data.msg, toastOptions);
      } else if (error.message) {
        toast.error(error.message, toastOptions);
      } else {
        toast.error("Something went wrong. Please try again.", toastOptions);
      }
    }
    setLoading(false);
  };

  return (
    <StyledContainer>
      <div className="brand">
        <img src={Logo} alt="logo" />
        <h1>CHATTERBOX</h1>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          autoFocus
        />
        <div className="password-container">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <SocialLoginButtons />
        <span>
          Don't have an account? <Link to="/register">Register</Link>
        </span>
      </form>
      <ToastContainer />
    </StyledContainer>
  );
}

const StyledContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  align-items: center;
  background: #131324;
  background-image: radial-gradient(circle at 50% 50%, #1a1a2e 0%, #0f0f1a 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(#4f46e5, transparent 60%);
    top: -200px;
    left: -200px;
    border-radius: 50%;
    opacity: 0.2;
    animation: move 15s linear infinite;
  }

  &::after {
    content: "";
    position: absolute;
    width: 500px;
    height: 500px;
    background: radial-gradient(#ec4899, transparent 60%);
    bottom: -150px;
    right: -150px;
    border-radius: 50%;
    opacity: 0.2;
    animation: move 20s linear infinite reverse;
  }

  @keyframes move {
    0% { transform: translate(0, 0); }
    50% { transform: translate(50px, 50px); }
    100% { transform: translate(0, 0); }
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    z-index: 10;
    img {
      height: 4rem;
      filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.2));
    }
    h1 {
      color: white;
      text-transform: uppercase;
      letter-spacing: 5px;
      font-size: 2rem;
      font-weight: 700;
      text-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
    }
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    background: rgba(255, 255, 255, 0.05);
    padding: 3rem 4rem;
    border-radius: 2rem;
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    backdrop-filter: blur(8.5px);
    -webkit-backdrop-filter: blur(8.5px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    z-index: 10;
    width: 100%;
    max-width: 450px;
  }

  input {
    background-color: transparent;
    padding: 1.2rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.8rem;
    color: white;
    width: 100%;
    font-size: 1rem;
    transition: all 0.3s ease;
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }

    &:focus {
      border: 1px solid #4f46e5;
      outline: none;
      background-color: rgba(255, 255, 255, 0.05);
      box-shadow: 0 0 15px rgba(79, 70, 229, 0.1);
    }
  }

  .password-container {
      position: relative;
      width: 100%;
  }

  .password-container input {
      width: 100%;
  }

  .password-container span {
      position: absolute;
      right: 15px;
      top: 50%;
      transform: translateY(-50%);
      color: rgba(255, 255, 255, 0.5);
      cursor: pointer;
      &:hover {
          color: white;
      }
  }

  .btn {
    background-color: #4f46e5;
    color: white;
    padding: 1rem 2rem;
    border: none;
    font-weight: bold;
    cursor: pointer;
    border-radius: 0.8rem;
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.3s ease-in-out;
    margin-top: 1rem;
    
    &:hover {
      background-color: #4338ca;
      box-shadow: 0 0 20px rgba(79, 70, 229, 0.4);
      transform: translateY(-2px);
    }
    
    &:disabled {
        background-color: #312e81;
        cursor: not-allowed;
        transform: none;
    }
  }

  span {
    color: white;
    text-transform: uppercase;
    margin-top: 1rem;
    font-size: 0.8rem;
    letter-spacing: 1px;
    text-align: center;
    
    a {
      color: #4f46e5;
      text-decoration: none;
      font-weight: bold;
      margin-left: 0.5rem;
      transition: color 0.3s ease;
      
      &:hover {
         color: #818cf8;
      }
    }
  }
`;

export default Login;