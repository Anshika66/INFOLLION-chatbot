import React from 'react';

const Navbar = ({ onNewChat }) => {
  return (
    <nav className="flex items-center justify-between p-4 px-8 bg-slate-900 border-b border-slate-800 shadow-lg w-full">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">G</div>
        <h1 className="text-xl font-bold tracking-tight">Gemini Chat</h1>
      </div>
      <button 
        onClick={onNewChat}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-colors rounded-full text-sm font-medium"
      >
        + New Chat
      </button>
    </nav>
  );
};

export default Navbar;
