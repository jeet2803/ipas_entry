import React from 'react';
import { MessageSquare, Mic, Send, X, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-12 right-6 w-14 h-14 bg-gov-saffron rounded-full shadow-lg flex items-center justify-center text-white hover:opacity-90 transition-all z-[60] group"
      >
        <div className="absolute inset-0 rounded-full bg-gov-saffron animate-ping opacity-20" />
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className="fixed bottom-[110px] right-6 w-96 h-[550px] bg-white rounded-[4px] shadow-2xl border border-border-gray flex flex-col z-[60] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gov-navy p-4 text-white flex items-center justify-between border-b-2 border-gov-saffron">
              <div className="flex items-center gap-2">
                <div className="bg-white p-1 rounded">
                  <Sparkles size={16} className="text-gov-navy" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider">iPAS AI Assistant</h3>
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="w-1.5 h-1.5 bg-success rounded-full" />
                    <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Secure session</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Content Swiper / Chat Area */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-gray-50/50 no-scrollbar">
              <div className="bg-white p-3 rounded shadow-sm border border-border-gray">
                <p className="text-[11px] font-bold text-gov-navy mb-2 uppercase tracking-tight">Suggested Queries</p>
                <div className="flex flex-wrap gap-2">
                  {["Top 10 delayed districts", "Fund requirement 60 days", "High-risk works Nashik"].map((q) => (
                    <button key={q} className="text-[10px] font-bold px-3 py-1.5 bg-gray-50 hover:bg-orange-50 text-text-muted hover:text-gov-saffron rounded border border-border-gray transition-all">
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-gov-navy flex-shrink-0 border border-blue-100">
                  <Sparkles size={16} />
                </div>
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-border-gray max-w-[80%]">
                  <p className="text-xs text-text-main leading-relaxed font-medium">
                    Hello! I'm your iPAS Governance Assistant. I can help you analyze fiscal data, project risks, and constituency performance. How can I assist you today?
                  </p>
                </div>
              </div>

              {/* Bot Response Example */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-gov-navy flex-shrink-0 border border-blue-100">
                  <Sparkles size={16} />
                </div>
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-border-gray max-w-[80%] space-y-2">
                  <p className="text-xs font-bold text-gov-navy border-b border-gray-100 pb-1 uppercase tracking-tight">Top 3 Delayed Districts</p>
                  <ul className="text-xs text-text-main space-y-2 font-bold">
                    <li className="flex items-center justify-between">
                      <span>1. Gadchiroli</span>
                      <span className="text-danger font-black">22% Delay</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>2. Washim</span>
                      <span className="text-danger font-black">19% Delay</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>3. Solapur</span>
                      <span className="text-gov-saffron font-black">17% Delay</span>
                    </li>
                  </ul>
                  <button className="w-full mt-2 py-1.5 bg-gov-navy text-white text-[10px] font-bold rounded uppercase tracking-widest hover:opacity-90 transition-colors">
                    View Impact Analysis
                  </button>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-border-gray">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  placeholder="Ask iPAS AI..."
                  className="w-full bg-gray-50 border border-border-gray rounded px-5 py-3 pr-24 text-xs font-bold focus:outline-none focus:border-gov-saffron transition-all"
                />
                <div className="absolute right-2 flex items-center gap-1">
                  <button className="p-1.5 text-text-muted hover:text-gov-navy transition-colors">
                    <Mic size={18} />
                  </button>
                  <button className="p-2 bg-gov-saffron text-white rounded hover:opacity-90 transition-colors">
                    <Send size={16} />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 justify-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Marathi</span>
                  <div className="w-6 h-3 bg-gray-200 rounded-full relative">
                    <div className="absolute left-0.5 top-0.5 w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">English</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
