import React from 'react';
import { TIME_RANGE_OPTIONS, SCHEME_CATEGORIES } from '../constants/dashboardData';
import { Filter, MapPin, Calendar, Layers, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

interface FilterBarProps {
  aiMode: boolean;
  setAiMode: (mode: boolean) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ aiMode, setAiMode }) => {
  return (
    <div className="fixed top-[65px] left-0 right-0 z-40 bg-white border-b border-border-gray shadow-sm px-8 py-3 flex items-center justify-between h-[50px]">
      <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 group">
          <Calendar size={16} className="text-text-muted group-hover:text-gov-saffron transition-colors" />
          <select className="text-sm font-bold text-text-main bg-transparent border-none focus:ring-0 cursor-pointer">
            {TIME_RANGE_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
          </select>
        </div>

        <div className="h-4 w-[1px] bg-border-gray" />

        <div className="flex items-center gap-2 group">
          <MapPin size={16} className="text-text-muted group-hover:text-gov-saffron transition-colors" />
          <div className="flex items-center gap-1 font-bold">
            <select className="text-sm font-bold text-text-main bg-transparent border-none focus:ring-0 cursor-pointer min-w-[100px]">
              <option>Maharashtra</option>
            </select>
            <span className="text-border-gray">/</span>
            <select className="text-sm font-bold text-text-main bg-transparent border-none focus:ring-0 cursor-pointer min-w-[100px]">
              <option>All Divisions</option>
              <option>Pune</option>
              <option>Nashik</option>
              <option>Konkan</option>
            </select>
          </div>
        </div>

        <div className="h-4 w-[1px] bg-border-gray" />

        <div className="flex items-center gap-2 group">
          <Layers size={16} className="text-text-muted group-hover:text-gov-saffron transition-colors" />
          <select className="text-sm font-bold text-text-main bg-transparent border-none focus:ring-0 cursor-pointer">
            {SCHEME_CATEGORIES.map(opt => <option key={opt}>{opt}</option>)}
          </select>
        </div>

        <div className="h-4 w-[1px] bg-border-gray" />

        <div className="flex items-center gap-2 group">
          <Activity size={16} className="text-text-muted group-hover:text-gov-saffron transition-colors" />
          <select className="text-sm font-bold text-text-main bg-transparent border-none focus:ring-0 cursor-pointer border-none shadow-none">
            <option>All Projects</option>
            <option>On Track</option>
            <option>Delayed</option>
            <option>High Risk</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-3 cursor-pointer group">
          <span className={cn(
            "text-[10px] uppercase font-bold tracking-widest transition-colors",
            aiMode ? "text-gov-saffron" : "text-text-muted group-hover:text-text-main"
          )}>
            AI View Mode
          </span>
          <div 
            onClick={() => setAiMode(!aiMode)}
            className={cn(
              "w-10 h-5 rounded-full relative transition-all duration-300",
              aiMode ? "bg-gov-saffron" : "bg-gray-300"
            )}
          >
            <div className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300",
              aiMode ? "left-[22px]" : "left-[2px]"
            )} />
          </div>
        </label>
      </div>
    </div>
  );
};
