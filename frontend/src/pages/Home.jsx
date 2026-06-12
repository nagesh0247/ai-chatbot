import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RiMoonClearLine, 
  RiSunLine, 
  RiDeleteBinLine, 
  RiRobot2Line, 
  RiQuestionnaireLine,
  RiMenuLine,
  RiCloseLine,
  RiAddLine,
  RiMessage3Line,
  RiAlertLine,
  RiSearchLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiSparklingLine
} from 'react-icons/ri';
import api from '../services/api';
import Message from '../components/Message';
import ChatBox from '../components/ChatBox';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState('dark'); // Default to dark theme for premium ChatGPT-like aesthetic
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const messagesEndRef = useRef(null);

  // Suggested Prompts
  const suggestedPrompts = [
    { label: "Explain React Hooks", query: "Explain React Hooks" },
    { label: "Write a Node.js API", query: "Write a Node.js API" },
    { label: "Generate Interview Questions", query: "Generate Interview Questions for student internships" },
    { label: "Explain MongoDB Aggregation", query: "Explain MongoDB Aggregation pipeline stages" }
  ];

  // 1. Load chat history on mount
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setError(null);
        const data = await api.getHistory();
        if (data && data.history) {
          setMessages(data.history);
        }
      } catch (err) {
        console.error(err);
        setError('Could not load chat history. Ensure MongoDB is active and the backend is running.');
      }
    };
    fetchHistory();
  }, []);

  // 2. Manage Theme initialization
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, []);

  // 3. Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  };

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // Optimistically add user message to list
    const userMsg = {
      role: 'user',
      message: text,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const data = await api.sendMessage(text);
      if (data && data.aiMessage) {
        setMessages(prev => [...prev, data.aiMessage]);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred while calling the Gemini API. Operating in local mode.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear your entire chat history? This cannot be undone.')) {
      try {
        setError(null);
        await api.clearHistory();
        setMessages([]);
      } catch (err) {
        console.error(err);
        setError('Failed to clear chat history. Please try again.');
      }
    }
  };

  const handleDeleteMessage = async (id, e) => {
    e.stopPropagation(); // Avoid triggering send message again when clicking delete
    if (!id) return;
    try {
      setError(null);
      await api.deleteMessage(id);
      // Remove deleted message from state
      setMessages(prev => prev.filter(msg => msg._id !== id));
    } catch (err) {
      console.error(err);
      setError('Failed to delete message. Please try again.');
    }
  };

  // Filter user prompts in previous history
  const filteredHistory = messages
    .filter(msg => msg.role === 'user' && msg._id)
    .filter(msg => msg.message.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className={`app-container select-none h-screen w-screen overflow-hidden flex ${theme === 'dark' ? 'dark bg-[#0b0f19]' : 'bg-[#f4f6fa]'}`}>
      
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/60 z-30 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <motion.aside 
        animate={{ 
          width: sidebarOpen ? 280 : 0,
          x: sidebarOpen ? 0 : -280
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        className={`fixed md:relative top-0 bottom-0 left-0 z-40 h-full flex flex-col bg-[#0f172a] text-[#f8fafc] border-r border-slate-900 overflow-hidden shadow-2xl`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-900/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <RiSparklingLine className="text-lg animate-pulse" />
            </div>
            <span className="font-header font-bold text-base tracking-wide">Career Advisor</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
          >
            <RiCloseLine className="text-xl" />
          </button>
        </div>

        {/* New Chat Button */}
        <button 
          onClick={() => { setMessages([]); setSidebarOpen(window.innerWidth > 768); }} 
          className="mx-4 mt-4 mb-2 p-3 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 hover:border-indigo-500/50 rounded-xl text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <RiAddLine className="text-lg text-indigo-400" /> New Chat
        </button>

        {/* Chat Search Bar */}
        <div className="mx-4 my-2 relative">
          <RiSearchLine className="absolute left-3 top-2.5 text-slate-500 text-sm" />
          <input 
            type="text" 
            placeholder="Search previous chats..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-850 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-300 outline-none focus:border-indigo-500/50 transition-colors placeholder-slate-600"
          />
        </div>

        {/* History Area */}
        <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-1 scrollbar-thin">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 select-none">Previous Conversations</span>
          {filteredHistory.length === 0 ? (
            <div className="text-xs text-slate-500 italic p-3 text-center bg-slate-950/20 rounded-xl border border-dashed border-slate-900">
              No results found
            </div>
          ) : (
            filteredHistory
              .slice(-15) // Show last 15
              .map((msg, idx) => (
                <div 
                  key={msg._id || idx} 
                  onClick={() => handleSendMessage(msg.message)}
                  className="group relative flex items-center justify-between p-3 rounded-xl bg-slate-900/40 hover:bg-slate-850 cursor-pointer border border-transparent hover:border-slate-800 transition-all select-none"
                >
                  <div className="flex items-center gap-2 overflow-hidden w-[80%]">
                    <RiMessage3Line className="text-slate-400 flex-shrink-0" />
                    <span className="text-[13px] text-slate-300 truncate group-hover:text-slate-100">{msg.message}</span>
                  </div>
                  
                  {/* Delete individual chat button */}
                  <button 
                    onClick={(e) => handleDeleteMessage(msg._id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 rounded transition-opacity"
                    title="Delete message from history"
                  >
                    <RiDeleteBinLine className="text-xs" />
                  </button>
                </div>
              ))
          )}
        </div>

        {/* Footer clear history buttons */}
        <div className="p-4 border-t border-slate-900/80 flex flex-col gap-2">
          <button 
            onClick={handleClearHistory}
            className="w-full py-2.5 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 text-red-400 hover:text-red-300 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
          >
            <RiDeleteBinLine className="text-sm" /> Clear All Chats
          </button>
        </div>
      </motion.aside>

      {/* Main Chat Workspace */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Navbar Header */}
        <header className="h-[64px] border-b border-slate-900/85 px-6 flex items-center justify-between bg-slate-950/20 backdrop-blur-md z-20">
          <div className="flex items-center gap-3">
            {/* Toggle Sidebar Button */}
            {!sidebarOpen && (
              <button 
                onClick={() => setSidebarOpen(true)}
                className="p-1.5 bg-[#151c2c] border border-slate-800 rounded-lg text-slate-300 hover:text-white hover:border-indigo-500/50 transition-all active:scale-95"
                aria-label="Expand sidebar"
              >
                <RiMenuLine className="text-lg" />
              </button>
            )}
            
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 flex items-center justify-center">
                <RiRobot2Line className="text-lg" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-sm font-bold text-slate-100 leading-none">Student Career Bot</h2>
                <span className="text-[10px] text-green-400 font-medium mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span> Live Guidance
                </span>
              </div>
            </div>
          </div>

          {/* Theme switcher actions */}
          <button 
            onClick={toggleTheme} 
            className="w-9 h-9 bg-[#151c2c] hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/40 rounded-xl flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
            title={`Toggle ${theme === 'light' ? 'Dark' : 'Light'} Theme`}
          >
            {theme === 'light' ? <RiMoonClearLine /> : <RiSunLine />}
          </button>
        </header>

        {/* Global Error Banner */}
        {error && (
          <div className="m-4 max-w-3xl mx-auto w-full px-4 py-3 bg-red-950/25 border border-red-900/40 rounded-xl text-red-400 text-xs flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2">
              <RiAlertLine className="text-base flex-shrink-0" />
              <span>{error}</span>
            </div>
            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-200">
              <RiCloseLine className="text-lg" />
            </button>
          </div>
        )}

        {/* Messages Content Display */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
          <div className="w-full max-w-3xl mx-auto flex flex-col gap-6">
            
            {messages.length === 0 ? (
              /* Center Welcome Panel (ChatGPT inspired) */
              <div className="flex flex-col items-center justify-center py-12 md:py-24 text-center max-w-xl mx-auto gap-8">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-3xl animate-bounce">
                  <RiQuestionnaireLine />
                </div>
                
                <div className="flex flex-col gap-2">
                  <h1 className="text-2xl md:text-3xl font-header font-black text-slate-100 tracking-tight">How can I help you today?</h1>
                  <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                    Ask me about career choices, high-paying jobs, college degree majors, study paths, or tech questions like hooks and aggregation.
                  </p>
                </div>

                {/* Suggested Prompts Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 w-full mt-4">
                  {suggestedPrompts.map((prompt, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSendMessage(prompt.query)}
                      className="p-4 rounded-xl border border-slate-900 bg-slate-900/30 hover:bg-[#151c2c] hover:border-slate-800 hover:scale-[1.02] text-left text-xs font-semibold text-slate-300 hover:text-slate-100 shadow-sm transition-all duration-200"
                    >
                      {prompt.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Message logs list */
              messages.map((msg, index) => (
                <Message 
                  key={msg._id || index}
                  role={msg.role}
                  message={msg.message}
                  timestamp={msg.timestamp}
                />
              ))
            )}

            {/* AI thinking state loader */}
            {isLoading && <LoadingSpinner />}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Bottom Input Area container */}
        <div className="p-6 border-t border-slate-900/70 bg-[#0b0f19]/80 backdrop-blur-sm">
          <div className="w-full max-w-3xl mx-auto flex flex-col gap-2.5">
            <ChatBox onSendMessage={handleSendMessage} isLoading={isLoading} />
            <span className="text-[11px] text-slate-600 text-center font-medium select-none">
              Gemini Career Guide uses AI. Double-check major educational options.
            </span>
          </div>
        </div>

      </main>

    </div>
  );
};

export default Home;
