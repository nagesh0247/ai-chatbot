import React, { useState, useRef, useEffect } from 'react';
import { RiSendPlane2Fill } from 'react-icons/ri';

/**
 * ChatBox component containing the input textarea and send button
 */
const ChatBox = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize input text area
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px'; // Base reset
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 150)}px`;
    }
  }, [text]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text.trim());
      setText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = '44px';
      }
    }
  };

  const handleKeyDown = (e) => {
    // Send on Enter, newline on Shift+Enter
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="w-full max-w-3xl mx-auto flex items-end bg-[#151c2c]/80 border border-slate-800 focus-within:border-indigo-500/80 rounded-2xl p-2 pr-3 shadow-lg backdrop-blur-md transition-all duration-200"
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask something about career planning or student guidance..."
        disabled={isLoading}
        rows={1}
        className="w-full bg-transparent text-slate-200 text-sm outline-none resize-none px-3 py-2.5 max-h-[150px] leading-relaxed placeholder-slate-500"
      />
      <button
        type="submit"
        disabled={!text.trim() || isLoading}
        className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-all ${
          text.trim() && !isLoading
            ? 'bg-indigo-600 text-white hover:bg-indigo-500 hover:scale-105 active:scale-95'
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }`}
        aria-label="Send message"
      >
        <RiSendPlane2Fill />
      </button>
    </form>
  );
};

export default ChatBox;
