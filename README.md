
![Quick-Chat Logo](client/src/assets/logo.png)

# MERN Chat Application

A real-time chat application built using the MERN stack (MongoDB, Express, React, Node.js) and Socket.io for real-time messaging.

## Features

- Real-time messaging
- User authentication (Signup/Login)
- Profile management
- Image sharing
- Online user status
- Dark Material Design UI

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Real-time**: Socket.io
- **Image Storage**: Cloudinary

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB URI
- Cloudinary Account

### Installation

1. **Clone the repository**

2. **Setup Server**
   ```bash
   cd server
   npm install
   ```
   - Create a `.env` file in the `server` directory based on `.env.example`.
   - Run the server:
     ```bash
     npm run server
     ```

3. **Setup Client**
   ```bash
   cd client
   npm install
   ```
   - Create a `.env` file in the `client` directory based on `.env.example`.
   - Run the client:
     ```bash
     npm run dev
     ```

## Environment Variables

Check `server/.env.example` and `client/.env.example` for required environment variables.
