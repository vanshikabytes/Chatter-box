import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Logo from "../assets/mylogo.png";
import Logout from "./Logout";

export default function Contacts({ contacts, changeChat }) {
  const [currentUserName, setCurrentUserName] = useState("");
  const [currentUserImage, setCurrentUserImage] = useState("");
  const [currentSelected, setCurrentSelected] = useState(undefined);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      const storedUser = localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY);
      if (storedUser) {
        try {
          const data = JSON.parse(storedUser);
          setCurrentUserName(data?.username || "Guest");
          setCurrentUserImage(data?.avatarImage || "");
        } catch (error) {
          console.error("Error parsing localStorage data:", error);
        }
      }
    };
    fetchUserData();
  }, []);

  const changeCurrentChat = (index, contact) => {
    setCurrentSelected(index);
    changeChat(contact);
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {currentUserImage && currentUserName && (
        <Container>
          <div className="brand">
            <img src={Logo} alt="logo" />
            <h3>Chatter Box</h3>
          </div>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="contacts">
            {filteredContacts.map((contact, index) => (
              <div
                key={contact._id}
                className={`contact ${index === currentSelected ? "selected" : ""}`}
                onClick={() => changeCurrentChat(index, contact)}
              >
                <div className="avatar">
                  <img
                    src={
                      contact.avatarImage.startsWith("http")
                        ? contact.avatarImage
                        : `data:image/svg+xml;base64,${contact.avatarImage}`
                    }
                    onError={(e) => (e.target.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=error")}
                    alt="avatar"
                  />
                </div>
                <div className="username">
                  <h3>{contact.username}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="current-user">
            <div className="avatar">
              {currentUserImage && (
                <img
                  src={
                    currentUserImage.startsWith("http")
                      ? currentUserImage
                      : `data:image/svg+xml;base64,${currentUserImage}`
                  }
                  onError={(e) => (e.target.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=default")}
                  alt="avatar"
                />
              )}
            </div>
            <div className="username">
              <h2>{currentUserName}</h2>
            </div>
            <Logout />
          </div>
        </Container>
      )}
    </>
  );
}

const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 10% 65% 15%;
  overflow: hidden;
  background-color: #080420;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  
  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    padding-top: 1rem;
    img {
      height: 2rem;
    }
    h3 {
      color: white;
      text-transform: uppercase;
      font-size: 1rem;
    }
  }

  .search-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 1rem;
    
    input {
      width: 100%;
      background-color: rgba(255, 255, 255, 0.1);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 0.5rem;
      padding: 0.8rem;
      font-size: 0.9rem;
      
      &::placeholder {
        color: #ddd;
      }
      
      &:focus {
        outline: none;
        background-color: rgba(255, 255, 255, 0.15);
        border-color: #9186f3;
      }
    }
  }

  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow-y: auto;
    gap: 0.8rem;
    padding: 0.5rem 0;
    
    &::-webkit-scrollbar {
      width: 0.2rem;
      &-thumb {
        background-color: #ffffff39;
        width: 0.1rem;
        border-radius: 1rem;
      }
    }

    .contact {
      background-color: rgba(255, 255, 255, 0.05);
      min-height: 4rem;
      cursor: pointer;
      width: 90%;
      border-radius: 0.5rem;
      padding: 0.5rem;
      display: flex;
      gap: 1rem;
      align-items: center;
      transition: 0.3s ease-in-out;
      
      .avatar {
        img {
          height: 3rem;
          border-radius: 50%;
          border: 2px solid transparent;
        }
      }
      .username {
        h3 {
          color: white;
          font-size: 0.95rem;
        }
      }
    }

    .selected {
      background-color: #9a86f3;
      box-shadow: 0 0 10px rgba(154, 134, 243, 0.6);
      
      .wrapper {
        color: #212121;
      }
      
      .avatar {
        img {
            border-color: white;
        }
      }
    }
  }

  .current-user {
    background-color: #0d0d30;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    
    .avatar {
      img {
        height: 3.5rem;
        max-inline-size: 100%;
        border-radius: 50%;
        border: 2px solid #9a86f3;
      }
    }
    .username {
      h2 {
        color: white;
        font-size: 1.1rem;
      }
    }
    
    @media screen and (max-width: 720px) {
      gap: 0.5rem;
      .username {
        h2 {
          font-size: 1rem;
        }
      }
    }
  }
`;
