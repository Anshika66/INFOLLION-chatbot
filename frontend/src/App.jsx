import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import ChatBox from './components/ChatBox';

const API_BASE = 'http://localhost:5001';

function App() {
  const [chatId, setChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  // Initialize new chat on startup
  useEffect(() => {
    startNewChat();
  }, []);

  const startNewChat = async () => {
    try {
      const res = await axios.post(`${API_BASE}/new-chat`);
      setChatId(res.data.chatId);
      setMessages([]);
      setFileName('');
      setImagePreview(null);
    } catch (err) {
      console.error('Error starting new chat:', err);
      alert('Failed to connect to backend');
    }
  };

  const handleSendMessage = async (text) => {
    if (!chatId) return;

    // Optimistic UI update
    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/message`, {
        chatId,
        message: text
      });

      const aiMsg = { role: 'assistant', content: res.data.response };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error sending message:', err);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please check your API key and backend.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadDoc = async (file) => {
    if (!file || !chatId) return;
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('chatId', chatId);

    try {
      setIsLoading(true);
      const res = await axios.post(`${API_BASE}/upload-doc`, formData);
      setFileName(res.data.fileName);
      alert('Document uploaded successfully!');
    } catch (err) {
      console.error('Doc upload error:', err);
      alert('Failed to upload document');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadImage = async (file) => {
    if (!file || !chatId) return;

    // Show local preview
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('chatId', chatId);

    try {
      setIsLoading(true);
      await axios.post(`${API_BASE}/upload-image`, formData);
      alert('Image uploaded successfully!');
    } catch (err) {
      console.error('Image upload error:', err);
      alert('Failed to upload image');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center">
      <div className="w-full max-w-5xl flex flex-col min-h-screen">
        <Navbar onNewChat={startNewChat} />
        <main className="flex-1 overflow-hidden flex justify-center">
          <ChatBox 
            messages={messages}
            onSendMessage={handleSendMessage}
            onUploadDoc={handleUploadDoc}
            onUploadImage={handleUploadImage}
            isLoading={isLoading}
            fileName={fileName}
            imagePreview={imagePreview}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
