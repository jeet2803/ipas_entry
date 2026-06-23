import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { MLA_SCORECARD_DATA, DELAY_DECOMPOSITION } from '../constants/dashboardData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { User, MapPin, TrendingUp, AlertCircle, Clock } from 'lucide-react';

export const BottomSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
      {/* MLA Scorecards */}
      <div className="xl:col-span-2 geo-panel">
        <div className="geo-panel-header">
          <span>MLA Constituency Performance</span>
          <button className="text-[10px] font-bold text-gov-saffron hover:underline uppercase tracking-widest">
            Full Scorecard Ranking
          </button>
        </div>

        <div className="geo-panel-body grid grid-cols-1 md:grid-cols-3 gap-4">
          {MLA_SCORECARD_DATA.map((mla, idx) => (
            <div key={idx} className="bg-white rounded-sm border border-border-gray p-4 hover:border-gov-saffron/50 transition-all duration-300 group h-[250px] overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gov-navy rounded-full flex items-center justify-center text-white">
                  <User size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-main group-hover:text-gov-navy transition-colors tracking-tight">{mla.name}</h4>
                  <p className="text-[10px] text-text-muted flex items-center gap-1 font-bold uppercase">
                    <MapPin size={10} className="text-gov-saffron" />
                    {mla.constituency}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                 <div>
                    <p className="text-[9px] font-black text-text-muted uppercase tracking-widest">Utilization</p>
                    <p className={cn(
                      "text-xl font-black tracking-tighter",
                      mla.utilization >= 85 ? "text-success" : mla.utilization >= 60 ? "text-gov-saffron" : "text-danger"
                    )}>{mla.utilization}%</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[9px] font-black text-text-muted uppercase tracking-widest">Sanctioned</p>
                    <p className="text-sm font-black text-gov-navy">₹{mla.sanctioned} Cr</p>
                 </div>
              </div>

              <div className="space-y-3">
                <div className="h-1.5 w-full bg-gray-100 rounded-sm overflow-hidden flex">
                  <div className="h-full bg-success" style={{ width: `${mla.utilization}%` }} />
                  <div className="h-full bg-gov-saffron" style={{ width: `${(mla.remaining / mla.sanctioned) * 100}%` }} />
                  <div className="h-full bg-danger" style={{ width: `${(mla.lapsed / mla.sanctioned) * 100}%` }} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                   <div className="bg-[#fafafa] p-1.5 rounded border border-border-gray">
                      <p className="text-[8px] font-black text-text-muted uppercase mb-0.5">Delayed</p>
                      <p className="text-xs font-black text-danger">{mla.works.delayed}</p>
                   </div>
                   <div className="bg-[#fafafa] p-1.5 rounded border border-border-gray">
                      <p className="text-[8px] font-black text-text-muted uppercase mb-0.5">Completed</p>
                      <p className="text-xs font-black text-success">{mla.works.completed}</p>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delay Decomposition */}
      <div className="geo-panel">
        <div className="geo-panel-header">
          <span>Delay Decomposition</span>
          <Clock size={14} className="text-danger" />
        </div>

        <div className="geo-panel-body flex flex-col">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={DELAY_DECOMPOSITION} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="scheme" hide />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#757575' }} />
              <Tooltip cursor={{ fill: '#fafafa' }} />
              <Legend verticalAlign="top" align="center" iconType="square" wrapperStyle={{ paddingBottom: '20px', fontSize: '10px', fontWeight: 700 }} />
              <Bar dataKey="approval" name="Approval" stackId="a" fill="#1a237e" barSize={30} />
              <Bar dataKey="funding" name="Funding" stackId="a" fill="#ff9800" />
              <Bar dataKey="execution" name="Execution" stackId="a" fill="#c62828" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          
          <div className="mt-4 space-y-3">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-text-muted uppercase">Worst Dept Breach</span>
                <span className="text-[10px] font-black text-danger bg-red-50 px-2 py-0.5 rounded border border-red-100">PWD (Urban)</span>
             </div>
             <div className="p-3 bg-gray-50 border border-border-gray rounded">
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle size={10} className="text-gov-saffron" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-gov-navy">AI Recommendation</span>
                </div>
                <p className="text-[10px] leading-relaxed text-text-main font-bold italic">
                  "Increase staffing in Division A-4 for technical sanction; 18-day bottleneck detected."
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
