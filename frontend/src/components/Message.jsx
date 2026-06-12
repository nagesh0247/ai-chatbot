import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { RiRobot2Line, RiUser3Line, RiFileCopyLine, RiCheckLine } from 'react-icons/ri';

/**
 * Message component rendering message bubble styled like ChatGPT dark mode
 */
const Message = ({ role, message, timestamp }) => {
  const isUser = role === 'user';
  const [copied, setCopied] = useState(false);

  // Helper to format date
  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const date = new Date(timeStr);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Copy whole response to clipboard
  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  // Custom code renderer for ReactMarkdown
  const CodeBlock = ({ node, inline, className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || '');
    const [codeCopied, setCodeCopied] = useState(false);
    const codeString = String(children).replace(/\n$/, '');

    const handleCopyCode = async () => {
      try {
        await navigator.clipboard.writeText(codeString);
        setCodeCopied(true);
        setTimeout(() => setCodeCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy code block:', err);
      }
    };

    if (inline) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    return (
      <div className="relative group/code my-4 rounded-lg overflow-hidden border border-slate-800 shadow-md">
        {/* Header bar of code block */}
        <div className="flex justify-between items-center px-4 py-2 bg-[#090d16] text-xs text-slate-400 font-mono select-none">
          <span>{match ? match[1].toLowerCase() : 'code'}</span>
          <button
            type="button"
            onClick={handleCopyCode}
            className="flex items-center gap-1 hover:text-slate-200 transition-colors"
          >
            {codeCopied ? <RiCheckLine className="text-green-400" /> : <RiFileCopyLine />}
            <span>{codeCopied ? 'Copied' : 'Copy code'}</span>
          </button>
        </div>
        
        {/* Code Syntax Highlight */}
        <SyntaxHighlighter
          style={vscDarkPlus}
          language={match ? match[1] : 'javascript'}
          PreTag="div"
          customStyle={{
            margin: 0,
            background: '#0c101d',
            padding: '16px',
            fontSize: '13px',
            lineHeight: 1.5,
          }}
          {...props}
        >
          {codeString}
        </SyntaxHighlighter>
      </div>
    );
  };

  return (
    <div className={`flex w-full gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar Icon */}
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 border transition-all ${
          isUser 
            ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm' 
            : 'bg-slate-800 border-slate-700 text-indigo-400 shadow-sm'
        }`}>
          {isUser ? <RiUser3Line /> : <RiRobot2Line />}
        </div>

        {/* Message Bubble Container */}
        <div className="flex flex-col group/bubble max-w-full">
          <div className={`px-4 py-3 rounded-2xl shadow-md border relative transition-all duration-200 ${
            isUser 
              ? 'bg-indigo-600 text-white border-indigo-500 rounded-tr-none' 
              : 'bg-[#151c2c] text-slate-100 border-slate-800 rounded-tl-none hover:border-slate-700'
          }`}>
            
            {/* Message Body Content */}
            <div className="prose-custom break-words">
              {isUser ? (
                <div style={{ whiteSpace: 'pre-wrap' }}>{message}</div>
              ) : (
                <ReactMarkdown components={{ code: CodeBlock }}>
                  {message}
                </ReactMarkdown>
              )}
            </div>

            {/* Quick copy response button for bot replies (shows on hover) */}
            {!isUser && (
              <div className="absolute right-2 top-2 opacity-0 group-hover/bubble:opacity-100 transition-opacity bg-slate-900 border border-slate-800 rounded p-1 flex items-center shadow-lg z-10">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1 transition-colors"
                  title="Copy answer"
                >
                  {copied ? <RiCheckLine className="text-green-400" /> : <RiFileCopyLine />}
                  {copied && <span>Copied</span>}
                </button>
              </div>
            )}
          </div>

          {/* Message Timestamp */}
          {timestamp && (
            <span className={`text-[10px] text-slate-500 mt-1 block select-none ${isUser ? 'text-right' : 'text-left'}`}>
              {formatTime(timestamp)}
            </span>
          )}
        </div>

      </div>
    </div>
  );
};

export default Message;
