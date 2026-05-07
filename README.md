# Gemini Full-Stack Chatbot

A simple, beginner-friendly full-stack chatbot using Google's Gemini 1.5 Flash model.

## Features
- 💬 **Text Chat**: Real-time conversation with Gemini.
- 📄 **Document Support**: Upload PDF or TXT files and ask questions about them.
- 🖼️ **Image Support**: Upload JPG/PNG images for multimodal analysis.
- 🧠 **Session Memory**: Remembers previous messages in the current chat.
- 🔄 **New Chat**: Reset the conversation and context instantly.
- 🌑 **Dark UI**: Modern dark theme using Tailwind CSS.

## Tech Stack
- **Backend**: Node.js, Express, Multer, PDF-Parse, Google Generative AI SDK.
- **Frontend**: React (Vite), Axios, Tailwind CSS.

---

## Setup Instructions

### 1. Backend Setup
1. Open `backend/gemini.js`.
2. Replace `"PASTE_YOUR_GEMINI_API_KEY_HERE"` with your actual Gemini API key from [Google AI Studio](https://aistudio.google.com/).
3. Open your terminal and run:
   ```bash
   cd backend
   npm install
   npm start
   ```

### 2. Frontend Setup
1. Open a new terminal window.
2. Run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## Folder Structure
```
project/
├── backend/
│   ├── server.js      # Express server & API endpoints
│   ├── gemini.js      # Gemini API integration logic
│   ├── package.json   # Backend dependencies
│   └── uploads/       # Temporary folder for file processing
└── frontend/
    ├── src/
    │   ├── App.js           # Main app logic & state
    │   ├── components/      # UI components (ChatBox, Navbar, etc.)
    │   ├── main.js          # Entry point
    │   └── index.css        # Tailwind styles
    ├── package.json         # Frontend dependencies
    └── tailwind.config.js   # Tailwind configuration
```

## Important Notes
- This project uses **in-memory storage**. Refreshing the backend server will clear all active chat sessions.
- No database or authentication is used to keep it simple for beginners.
- Files are processed and then deleted from the `uploads/` folder immediately.
