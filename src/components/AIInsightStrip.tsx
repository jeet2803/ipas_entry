import React from 'react';
import { Sparkles, ArrowRight, Info, Zap } from 'lucide-react';
import { AI_INSIGHT_MESSAGES } from '../constants/dashboardData';
import { motion, AnimatePresence } from 'motion/react';

export const AIInsightStrip: React.FC = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % AI_INSIGHT_MESSAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-8 mb-6">
      <div className="bg-white border-l-4 border-gov-navy rounded-[4px] shadow-sm flex items-center overflow-hidden border border-border-gray">
        <div className="bg-gov-navy px-4 py-3 flex items-center gap-2 flex-shrink-0">
          <Sparkles size={16} className="text-white" />
          <span className="text-[10px] font-black uppercase tracking-tighter text-white">iPAS AI Advisor</span>
        </div>
        
        <div className="flex-grow px-6 py-3 flex items-center justify-between min-w-0 bg-[#fafafa]">
          <div className="flex items-center gap-3 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-text-main text-xs font-semibold whitespace-nowrap overflow-hidden text-ellipsis italic"
              >
                {AI_INSIGHT_MESSAGES[index]}
              </motion.p>
            </AnimatePresence>
          </div>
          
          <div className="flex items-center gap-4 flex-shrink-0 ml-4">
            <button className="flex items-center gap-1.5 px-3 py-1 bg-white border border-border-gray hover:bg-gray-50 transition-colors rounded text-[10px] font-bold text-gov-navy shadow-sm">
              <Info size={12} />
              Explain
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1 bg-gov-saffron hover:opacity-90 transition-colors rounded text-[10px] font-bold text-white shadow-sm">
              <Zap size={12} />
              Simulation
            </button>
            <button className="text-text-muted hover:text-text-main transition-colors">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
