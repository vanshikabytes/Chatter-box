import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import ChatInput from "./ChatInput";
import Logout from "./Logout";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { sendMessageRoute, recieveMessageRoute } from "../utils/APIRoutes";

export default function ChatContainer({ currentChat, socket }) {
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef();
  const [arrivalMessage, setArrivalMessage] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      const data = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY));
      if (data && currentChat) {
        const response = await axios.post(recieveMessageRoute, {
          from: data._id,
          to: currentChat._id,
        });
        setMessages(response.data);
      }
    };
    fetchMessages();
  }, [currentChat]);

  const handleSendMsg = async (msg) => {
    const data = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY));
    socket?.current?.emit("send-msg", {
      to: currentChat._id,
      from: data._id,
      msg,
    });
    await axios.post(sendMessageRoute, {
      from: data._id,
      to: currentChat._id,
      message: msg,
    });

    setMessages((prev) => [
      ...prev,
      { fromSelf: true, message: msg, createdAt: new Date().toISOString() },
    ]);
  };

  useEffect(() => {
    if (socket?.current) {
      socket.current.on("msg-recieve", (msg) => {
        setArrivalMessage({ fromSelf: false, message: msg });
      });

      socket.current.on("typing", () => setIsTyping(true));
      socket.current.on("stop-typing", () => setIsTyping(false));
    }
  }, [socket]);

  useEffect(() => {
    // Reset typing status when chat changes
    setIsTyping(false);
  }, [currentChat]);

  useEffect(() => {
    if (arrivalMessage) {
      setMessages((prev) => [...prev, arrivalMessage]);
    }
  }, [arrivalMessage]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <Container>
      <div className="chat-header">
        <div className="user-details">
          <div className="avatar">
            <img
              src={
                currentChat?.avatarImage?.includes("http")
                  ? currentChat.avatarImage
                  : `data:image/svg+xml;base64,${currentChat.avatarImage}`
              }
              onError={(e) => {
                e.target.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=default";
              }}
              alt="avatar"
            />
          </div>
          <div className="username">
            <h3>{currentChat?.username || "Unknown User"}</h3>
          </div>
        </div>
        <Logout />
      </div>
      <div className="chat-messages">
        {messages.map((message) => (
          <div ref={scrollRef} key={uuidv4()}>
            <div className={`message ${message.fromSelf ? "sended" : "recieved"}`}>
              <div className="content">
                <p>{message.message}</p>
                {message.createdAt && (
                  <span className="timestamp">
                    {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {isTyping && (
        <div className="typing-indicator">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      )}
      <ChatInput handleSendMsg={handleSendMsg} socket={socket} currentChat={currentChat} />
    </Container>
  );
}

const Container = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto; /* Flexible rows */
  gap: 0.1rem;
  overflow: hidden;
  height: 100%; /* Ensure it fills the parent */
  
  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem; /* Adjusted padding */
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(0, 0, 0, 0.2);
    
    .user-details {
      display: flex;
      align-items: center;
      gap: 1rem;
      
      .avatar {
        img {
          height: 3rem;
          border-radius: 50%;
          border: 2px solid #9a86f3;
        }
      }
      
      .username {
        h3 {
          color: white;
          font-size: 1.2rem;
        }
      }
    }
  }

  .chat-messages {
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow-y: auto;
    
    &::-webkit-scrollbar {
      width: 0.2rem;
      &-thumb {
        background-color: #ffffff39;
        width: 0.1rem;
        border-radius: 1rem;
      }
    }

    .message {
      display: flex;
      align-items: center;

      .content {
        max-width: 60%;
        padding: 1rem;
        font-size: 1rem;
        border-radius: 1rem;
        color: #d1d1d1;
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        
        @media screen and (max-width: 720px) {
          max-width: 80%;
        }
        
        p {
          margin: 0;
          word-break: break-word;
        }
        
        .timestamp {
          font-size: 0.7rem;
          opacity: 0.6;
          align-self: flex-end;
          margin-top: 0.2rem;
        }
      }
    }

    .sended {
      justify-content: flex-end;
      
      .content {
        background-color: #4f04ff21;
        border: 1px solid rgba(79, 4, 255, 0.3);
        border-radius: 1rem 1rem 0 1rem;
      }
    }

    .recieved {
      justify-content: flex-start;
      
      .content {
        background-color: #9900ff20;
        border: 1px solid rgba(153, 0, 255, 0.3);
        border-radius: 1rem 1rem 1rem 0;
      }
    }
  }

  .typing-indicator-container {
      /* Only visible when typing */
      padding: 0 2rem;
      margin-bottom: 0.5rem;
  }
  
  .typing-indicator {
    display: flex;
    gap: 5px;
    
    .dot {
      width: 8px;
      height: 8px;
      background-color: #9a86f3;
      border-radius: 50%;
      animation: bounce 1.4s infinite ease-in-out both;
    }
    
    .dot:nth-child(1) { animation-delay: -0.32s; }
    .dot:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }
  }
`;
