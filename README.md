# AI-Powered FAQ Chatbot Portal

A complete, production-ready full-stack FAQ Chatbot application built using **React.js** (frontend), **Node.js + Express.js** (backend), and **MongoDB** (database) with **Gemini AI** integration.

This application acts as a customer service assistant that answers frequently asked questions and records conversations. It features a responsive ChatGPT-like design with dark/light themes, automatic scrolling, pre-defined suggestion chips, and conversation history preservation.

---

## Project Structure

```text
ai-faq-chatbot/
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB connection configuration
│   ├── controllers/
│   │   └── chatController.js# API handlers (sendMessage, getHistory, clearHistory)
│   ├── middleware/
│   │   └── errorHandler.js  # Global Express error handler
│   ├── models/
│   │   └── Chat.js          # Mongoose Schema
│   ├── routes/
│   │   └── chatRoutes.js    # Express route mappings
│   ├── services/
│   │   └── geminiService.js # Google Gemini API client service
│   ├── .env                 # Environment variables config
│   ├── package.json         # Backend dependencies
│   └── server.js            # Entry server file
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ChatBox.jsx        # Message text input field
    │   │   ├── LoadingSpinner.jsx # AI generation thinking dots
    │   │   └── Message.jsx        # Individual chat message bubble
    │   ├── pages/
    │   │   └── Home.jsx           # Main page orchestrator
    │   ├── services/
    │   │   └── api.js             # Axios API utility requests
    │   ├── App.jsx                # Layout wrapper
    │   ├── index.css              # Design tokens and theme styling
    │   └── main.jsx               # React main loader
    ├── index.html                 # HTML baseline shell
    ├── vite.config.js             # Vite development server settings
    └── package.json               # Frontend dependencies
```

---

## Features

1. **ChatGPT-Inspired UI**: Responsive layout adjusting seamlessly across desktop, tablet, and mobile.
2. **Context-Aware Gemini AI Integration**: Maintains previous message logs for multi-turn chats.
3. **Database Persistence**: Stores all chat history automatically in MongoDB.
4. **Theme Switcher**: Dark and Light theme preferences persisted in `localStorage`.
5. **Interactive Suggestion Cards**: Clickable cards to instantly test typical FAQ inquiries.
6. **Graceful Error Handling**: Elegant banners showing server, Gemini, or DB connection issues.
7. **Clear History**: Clears entire chat history from MongoDB with one click.
8. **Auto-Scrolling**: Keeps viewport scrolled to the latest messages.

---

## Prerequisites

Before starting, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally (port 27017) or a MongoDB Atlas connection string.

---

## Setup Instructions

### 1. Backend Setup

1. Open your terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in the `.env` file (one has already been generated for you with the Gemini key):
   ```ini
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/faq-chatbot
   GEMINI_API_KEY=AIzaSyDVK7im9iGXoJ2hbVqu9QjzV1qU-3DgtlA
   ```

4. Start the backend server:
   * **Development Mode (with auto-reload)**:
     ```bash
     npm run dev
     ```
   * **Production Mode**:
     ```bash
     npm start
     ```
   *The backend should console log: `MongoDB Connected: localhost` and `Server is running in development mode on port 5000`.*

### 2. Frontend Setup

1. Open a new terminal window and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite React development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Testing API Endpoints

You can test backend routes using standard HTTP clients (Postman, Thunder Client, or cURL):

### 1. Get Conversation History
* **Endpoint**: `GET http://localhost:5000/api/history`
* **Response**:
  ```json
  {
    "success": true,
    "count": 0,
    "history": []
  }
  ```

### 2. Send Message
* **Endpoint**: `POST http://localhost:5000/api/chat`
* **Headers**: `Content-Type: application/json`
* **Body**:
  ```json
  {
    "message": "What is your refund policy?"
  }
  ```
* **Response**:
  ```json
  {
    "success": true,
    "userMessage": {
      "role": "user",
      "message": "What is your refund policy?",
      "_id": "...",
      "timestamp": "..."
    },
    "aiMessage": {
      "role": "model",
      "message": "...",
      "_id": "...",
      "timestamp": "..."
    }
  }
  ```

### 3. Clear Chat History
* **Endpoint**: `DELETE http://localhost:5000/api/history`
* **Response**:
  ```json
  {
    "success": true,
    "message": "Chat history cleared successfully"
  }
  ```
