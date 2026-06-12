import React from 'react';
import { RiRobot2Line } from 'react-icons/ri';

/**
 * LoadingSpinner component displaying a ChatGPT-style skeleton shimmer structure
 * and a thinking text indicator with bouncing circles
 */
const LoadingSpinner = () => {
  return (
    <div className="flex w-full gap-4 justify-start">
      <div className="flex gap-3 w-full max-w-[75%] flex-row">
        
        {/* Shimmering Avatar */}
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 border bg-slate-800 border-slate-700 text-indigo-400 shadow-sm animate-pulse">
          <RiRobot2Line />
        </div>

        {/* Shimmering AI Message Bubble */}
        <div className="flex flex-col w-full">
          <div className="px-5 py-4 rounded-2xl rounded-tl-none border border-slate-800 bg-[#151c2c] w-full flex flex-col gap-3 shadow-md">
            <div className="h-4 rounded bg-slate-800 animate-pulse w-3/4"></div>
            <div className="h-4 rounded bg-slate-800 animate-pulse w-11/12"></div>
            <div className="h-4 rounded bg-slate-800 animate-pulse w-1/2"></div>
          </div>

          {/* Thinking Subtitle Indicator */}
          <div className="flex items-center gap-1.5 mt-2 ml-1 text-slate-500">
            <span className="text-[12px] font-medium tracking-wide">Gemini is thinking</span>
            <div className="flex gap-0.5 mt-0.5">
              <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.32s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.16s]"></span>
              <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoadingSpinner;
