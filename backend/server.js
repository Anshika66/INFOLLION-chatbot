require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdf = require('pdf-parse');
const fs = require('fs');
const { getGeminiResponse } = require('./gemini');

const app = express();
const port = process.env.PORT || 5001;
app.use(cors());
app.use(express.json());
const chats = {};
const upload = multer({ dest: 'uploads/' });

// Create New Chat
app.post('/new-chat', (req, res) => {
  const chatId = Date.now().toString();
  chats[chatId] = {
    messages: [],
    documentText: "",
    image: null
  };
  res.status(200).json({ chatId });
});

// Upload Document (PDF/TXT)
app.post('/upload-doc', upload.single('file'), async (req, res) => {
  const { chatId } = req.body;
  const file = req.file;

  if (!chatId || !chats[chatId]) {
    return res.status(400).json({ error: "Invalid Chat ID" });
  }

  if (!file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    let extractedText = "";
    if (file.mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(file.path);
      const data = await pdf(dataBuffer);
      extractedText = data.text;
    } else if (file.mimetype === 'text/plain') {
      extractedText = fs.readFileSync(file.path, 'utf8');
    } else {
      return res.status(400).json({ error: "Unsupported file type" });
    }

    chats[chatId].documentText = extractedText;
    
    // Clean up uploaded file
    fs.unlinkSync(file.path);

    res.json({ message: "Document uploaded and processed", fileName: file.originalname });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ error: "Failed to process document" });
  }
});

// Upload Image (PNG/JPG)
app.post('/upload-image', upload.single('file'), (req, res) => {
  const { chatId } = req.body;
  const file = req.file;

  if (!chatId || !chats[chatId]) {
    return res.status(400).json({ error: "Invalid Chat ID" });
  }

  if (!file) {
    return res.status(400).json({ error: "No image uploaded" });
  }

  try {
    const imageData = fs.readFileSync(file.path).toString('base64');
    chats[chatId].image = {
      mimeType: file.mimetype,
      data: imageData
    };

    // Clean up uploaded file
    fs.unlinkSync(file.path);

    res.json({ message: "Image uploaded successfully", fileName: file.originalname });
  } catch (error) {
    console.error("Image Upload Error:", error);
    res.status(500).json({ error: "Failed to process image" });
  }
});

// Send Message
app.post('/message', async (req, res) => {
  const { chatId, message } = req.body;

  if (!chatId || !chats[chatId]) {
    return res.status(400).json({ error: "Invalid Chat ID" });
  }

  if (!message) {
    return res.status(400).json({ error: "Empty message" });
  }

  const chat = chats[chatId];

  try {
    const aiResponse = await getGeminiResponse(
      message,
      chat.messages,
      chat.documentText,
      chat.image
    );

    // Save history
    chat.messages.push({ role: 'user', content: message });
    chat.messages.push({ role: 'assistant', content: aiResponse });

    res.json({ response: aiResponse });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
