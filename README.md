# Real-Time Collaborative Notes App

A full-stack application built with React.js and Node.js that allows multiple users to create and edit notes in real-time.

## Features

- **Authentication**: JWT-based login with predefined users
- **Real-time Collaboration**: Live note updates using Socket.IO
- **Online Users**: See who's currently connected
- **Role-based Editing**: Only note creators can edit their notes
- **MongoDB Storage**: Persistent data storage
- **Modern UI**: Glassmorphism design with animations

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

## Quick Start

### 1. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas and update MONGO_URI in .env
```

### 2. Backend Setup
```bash
cd server
npm install
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
npm start
```

## Test Users

- `user1@test.com` / `password`
- `user2@test.com` / `password`
- `user3@test.com` / `password`

## Architecture

### Backend (Node.js + Express + Socket.IO)
- JWT authentication
- RESTful API for notes CRUD
- Real-time WebSocket communication
- In-memory data storage (easily extensible to MongoDB)

### Frontend (React.js)
- Context-based state management
- Real-time UI updates
- Optimistic UI patterns
- Socket.IO client integration

## API Endpoints

- `POST /auth/login` - User authentication
- `GET /notes` - Fetch all notes
- `POST /notes` - Create new note
- `PUT /notes/:id` - Update note

## Socket Events

- `note:update` - Client sends note updates
- `note:updated` - Server broadcasts updates
- `users:online` - Real-time online users list

## Tech Stack

- **Frontend**: React.js, Socket.IO Client, Axios
- **Backend**: Node.js, Express, Socket.IO, JWT
- **Real-time**: WebSocket communication
- **Authentication**: JSON Web Tokens