const { GoogleGenerativeAI } = require("@google/generative-ai");

// HARDCODED API KEY - PASTE YOUR KEY HERE
const API_KEY = "AIzaSyB7v6XfBPUCH0XP810HfMrl7LOAjS85ZZc";

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

async function getGeminiResponse(userMessage, chatHistory, documentText, imageData) {
  try {
    let promptParts = [];

    // 1. Add context from uploaded document if exists
    if (documentText) {
      promptParts.push({ text: `Context from uploaded document:\n${documentText}\n\n` });
    }

    // 2. Add chat history for memory
    if (chatHistory && chatHistory.length > 0) {
      promptParts.push({ text: "Previous conversation:\n" });
      chatHistory.forEach(msg => {
        promptParts.push({ text: `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n` });
      });
      promptParts.push({ text: "\n" });
    }

    // 3. Add current user message
    promptParts.push({ text: `User's current message: ${userMessage}` });

    // 4. Add image data if exists (Multimodal)
    if (imageData) {
      promptParts.push({
        inlineData: {
          mimeType: imageData.mimeType,
          data: imageData.data // base64 string
        }
      });
    }

    const result = await model.generateContent(promptParts);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to get response from Gemini.");
  }
}

module.exports = { getGeminiResponse };
