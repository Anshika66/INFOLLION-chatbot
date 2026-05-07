import React, { useRef, useEffect } from 'react';
import Message from './Message';

const ChatBox = ({ 
  messages, 
  onSendMessage, 
  onUploadDoc, 
  onUploadImage, 
  isLoading, 
  fileName, 
  imagePreview 
}) => {
  const [input, setInput] = React.useState('');
  const messagesEndRef = useRef(null);
  const docInputRef = useRef(null);
  const imageInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-4xl mx-auto w-full p-4">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-2 scrollbar-hide">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4 text-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center text-4xl shadow-inner mb-2">🤖</div>
            <h2 className="text-2xl font-bold text-slate-300">Welcome to Gemini Chat</h2>
            <p className="text-lg max-w-md">Ask me anything about your files or images. I'm here to help you understand your data better!</p>
          </div>
        ) : (
          messages.map((msg, idx) => <Message key={idx} message={msg} />)
        )}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none animate-pulse text-slate-400">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Previews */}
      {(fileName || imagePreview) && (
        <div className="flex space-x-4 mb-2 p-2 bg-slate-900/50 rounded-lg">
          {fileName && (
            <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1 rounded text-xs text-blue-400 border border-blue-400/30">
              <span>📄 {fileName}</span>
            </div>
          )}
          {imagePreview && (
            <div className="relative w-12 h-12 bg-slate-800 rounded border border-slate-700 overflow-hidden">
              <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      )}

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="mt-4 relative">
        <div className="flex items-center bg-slate-800 rounded-2xl p-2 shadow-xl border border-slate-700 focus-within:border-blue-500 transition-colors">
          {/* File Uploads */}
          <div className="flex space-x-1 px-2">
            <button 
              type="button" 
              onClick={() => docInputRef.current.click()}
              className="p-2 text-slate-400 hover:text-blue-400 transition-colors"
              title="Upload PDF/TXT"
            >
              📎
            </button>
            <button 
              type="button" 
              onClick={() => imageInputRef.current.click()}
              className="p-2 text-slate-400 hover:text-blue-400 transition-colors"
              title="Upload Image"
            >
              🖼️
            </button>
          </div>

          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-slate-100 p-2 outline-none"
            disabled={isLoading}
          />
          
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white p-2 px-4 rounded-xl transition-all"
          >
            Send
          </button>
        </div>

        {/* Hidden Inputs */}
        <input 
          type="file" 
          ref={docInputRef} 
          className="hidden" 
          accept=".pdf,.txt" 
          onChange={(e) => onUploadDoc(e.target.files[0])}
        />
        <input 
          type="file" 
          ref={imageInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={(e) => onUploadImage(e.target.files[0])}
        />
      </form>
    </div>
  );
};

export default ChatBox;
