import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React from 'react'
import { BsGithub, BsGoogle } from 'react-icons/bs'
import styled from 'styled-components';
import { firebaseAuth } from '../utils/FirebaseConfig';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { socialLoginRoute } from '../utils/APIRoutes';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SocialLoginButtons() {
  const navigate = useNavigate();
  const toastOptions = {
    position: "bottom-right",
    autoClose: 5000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };

  const providers = {
    google: new GoogleAuthProvider(),
    github: new GithubAuthProvider()
  }

  const firebaseLogin = async (loginType) => {
    try {
      const provider = providers[loginType];
      if (loginType === "google") {
        provider.setCustomParameters({ prompt: "select_account" });
      }
      const { user } = await signInWithPopup(firebaseAuth, provider);

      if (!user.email) {
        toast.error("Social login failed: No email provided by provider.", toastOptions);
        return;
      }

      const { data } = await axios.post(socialLoginRoute, {
        username: user.displayName,
        email: user.email,
        avatarImage: user.photoURL,
      });

      if (data.status) {
        localStorage.setItem(
          process.env.REACT_APP_LOCALHOST_KEY,
          JSON.stringify(data.user)
        );
        navigate("/");
      } else {
        toast.error(data.msg, toastOptions);
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.msg) {
        toast.error(err.response.data.msg, toastOptions);
      } else {
        toast.error("Social login failed. Please try again.", toastOptions);
      }
    }
  }

  return (
    <Container>
      <button type='button' onClick={() => firebaseLogin("google")}>
        <BsGoogle />
      </button>
      <button type='button' onClick={() => firebaseLogin("github")}>
        <BsGithub />
      </button>
    </Container>
  );
}

const Container = styled.div`
display:flex;
width:100%;
justify-content:center;
gap:1rem;
background-color:transparent;

button{
padding: 10px;
    background:transparent;
    border:0.1rem solid #4e0eff;
    color: white;
    padding:0.8rem;
    border-radius: 5px;
    font-weight:bold;
    font-size:1rem;
    cursor: pointer;
    display:flex;
    justify-content:center;
    align-items:center;
    &:hover {
      background-color:rgb(92, 104, 209);
    }
}`;