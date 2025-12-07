# Chatter-box

A full-stack real-time chat application built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.io.

## Features

- **Real-time Messaging**: Instant messaging powered by Socket.io.
- **User Authentication**: Secure login and registration using (JWT/Sessions) and bcrypt for password hashing.
- **Avatar Selection**: Users can choose an avatar for their profile.
- **Responsive Design**: Works on various screen sizes.

## Tech Stack

### Frontend (`public` folder)
- **React.js**: Library for building user interfaces.
- **CSS**: Custom styling.
- **Axios**: For making HTTP requests to the backend.

### Backend (`server` folder)
- **Node.js & Express.js**: Server-side runtime and framework.
- **MongoDB & Mongoose**: Database for storing users and messages.
- **Socket.io**: Real-time bidirectional event-based communication.
- **Bcrypt.js**: For password encryption.
- **Cors**: Middleware to enable Cross-Origin Resource Sharing.

## Getting Started

### Prerequisites
- Node.js installed on your machine.
- MongoDB installed locally or a MongoDB Atlas URI.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/vanshikabytes/Chatter-box.git
    cd Chatter-box
    ```

2.  **Setup Backend:**
    Navigate to the `server` directory and install dependencies:
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory and add your environment variables (e.g., PORT, MONGO_URL).

3.  **Setup Frontend:**
    Navigate to the `public` directory (this is the React client) and install dependencies:
    ```bash
    cd ../public
    npm install
    ```

### Running the Application

1.  **Start the Backend Server:**
    In the `server` directory:
    ```bash
    npm start
    ```

2.  **Start the Frontend:**
    In the `public` directory:
    ```bash
    npm start
    ```

The application should now be running on `http://localhost:3000` (or your defined port).
