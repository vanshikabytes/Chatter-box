import React from "react";
import { useNavigate } from "react-router-dom";
import { BiPowerOff } from "react-icons/bi";
import styled from "styled-components";
import axios from "axios";
import { logoutRoute } from "../utils/APIRoutes";
import { signOut } from "firebase/auth";
import { firebaseAuth } from "../utils/FirebaseConfig";

export default function Logout() {
  const navigate = useNavigate();
  const handleClick = async () => {
    try {
      const id = await JSON.parse(
        localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
      )?._id;
      // Notify server
      await axios.get(`${logoutRoute}/${id}`);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear Firebase session explicitly
      signOut(firebaseAuth).catch(() => console.log("Firebase signout failed"));
      sessionStorage.clear();
      localStorage.clear();
      navigate("/login");
    }
  };
  return (
    <Button onClick={handleClick}>
      <BiPowerOff />
    </Button>
  );
}

const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background-color: #9a86f3;
  border: none;
  cursor: pointer;
  svg {
    font-size: 1.3rem;
    color: #ebe7ff;
  }
`;