import React from 'react';
import { Award, AlertOctagon, TrendingUp, TrendingDown, Building2, UserCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { CONTRACTOR_PERFORMANCE, AGENCY_PERFORMANCE } from '../constants/dashboardData';

interface PerformanceListProps {
  title: string;
  data: any[];
  isContractor: boolean;
  isTop: boolean;
}

const PerformanceList: React.FC<PerformanceListProps> = ({ title, data, isContractor, isTop }) => {
  return (
    <div className="flex flex-col h-full bg-white border border-border-gray rounded-sm overflow-hidden">
      <div className={cn(
        "px-4 py-2 flex items-center justify-between border-b-2",
        isTop ? "bg-green-50 border-success" : "bg-red-50 border-danger"
      )}>
        <div className="flex items-center gap-2">
          {isTop ? <TrendingUp size={14} className="text-success" /> : <TrendingDown size={14} className="text-danger" />}
          <span className={cn(
            "text-[10px] font-black uppercase tracking-widest",
            isTop ? "text-success" : "text-danger"
          )}>{title}</span>
        </div>
        <div className="text-[9px] font-bold text-text-muted">FY25 Rank</div>
      </div>
      
      <div className="flex-grow overflow-y-auto no-scrollbar">
        {data.map((item, idx) => (
          <div 
            key={idx} 
            className="px-4 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-7 h-7 rounded flex items-center justify-center text-[11px] font-black",
                isTop ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
              )}>
                #{idx + 1}
              </div>
              <div>
                <p className="text-[11px] font-bold text-text-main group-hover:text-gov-navy transition-colors">{item.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[9px] font-bold text-text-muted uppercase">Score:</span>
                  <span className={cn(
                    "text-[10px] font-black",
                    isTop ? "text-success" : "text-danger"
                  )}>{item.score}/100</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              {isContractor ? (
                <div>
                  <p className="text-[10px] font-black text-gov-navy leading-none">{item.onTime}/{item.completed}</p>
                  <p className="text-[8px] font-bold text-text-muted uppercase mt-0.5 leading-none">On-Time Comp.</p>
                </div>
              ) : (
                <div>
                  <p className="text-[10px] font-black text-gov-navy leading-none">₹{item.utilized} Cr</p>
                  <p className="text-[8px] font-bold text-text-muted uppercase mt-0.5 leading-none">Utilization</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ContractorAgencyPerformance: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Contractors Panel */}
      <div className="geo-panel">
        <div className="geo-panel-header">
          <div className="flex items-center gap-2">
            <Building2 size={16} className="text-gov-navy" />
            <span>Contractor Ecosystem Analytics</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-gov-navy/5 text-gov-navy rounded text-[10px] font-bold border border-gov-navy/10">
            <Award size={12} className="text-gov-saffron" />
            Top 5 / Lowest 5 State-Wide
          </div>
        </div>
        
        <div className="geo-panel-body grid grid-cols-1 md:grid-cols-2 gap-4 h-[420px]">
          <PerformanceList 
            title="SLA Prime Performers" 
            data={CONTRACTOR_PERFORMANCE.top} 
            isContractor={true} 
            isTop={true} 
          />
          <PerformanceList 
            title="Critical Watchlist (Delays)" 
            data={CONTRACTOR_PERFORMANCE.lowest} 
            isContractor={true} 
            isTop={false} 
          />
        </div>
      </div>

      {/* Implementing Agencies Panel */}
      <div className="geo-panel">
        <div className="geo-panel-header">
          <div className="flex items-center gap-2">
            <UserCheck size={16} className="text-gov-navy" />
            <span>Implementing Agency Rankings</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-gov-navy/5 text-gov-navy rounded text-[10px] font-bold border border-gov-navy/10">
            <AlertOctagon size={12} className="text-danger" />
            Governance Maturity Matrix
          </div>
        </div>
        
        <div className="geo-panel-body grid grid-cols-1 md:grid-cols-2 gap-4 h-[420px]">
          <PerformanceList 
            title="Execution Leaders" 
            data={AGENCY_PERFORMANCE.top} 
            isContractor={false} 
            isTop={true} 
          />
          <PerformanceList 
            title="Capacity Stress Zones" 
            data={AGENCY_PERFORMANCE.lowest} 
            isContractor={false} 
            isTop={false} 
          />
        </div>
      </div>
    </div>
  );
};
