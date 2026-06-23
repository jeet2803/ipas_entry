import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  FunnelChart, Funnel, LabelList, Cell
} from 'recharts';
import { DISTRICT_PERFORMANCE, FUNNEL_DATA, HIGH_RISK_WORKS } from '../constants/dashboardData';
import { cn } from '../lib/utils';
import { MaharashtraMap } from './MaharashtraMap';
import { AlertCircle, Target, TrendingUp } from 'lucide-react';

export const GeoSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {/* District Performance */}
      <div className="geo-panel">
        <div className="geo-panel-header">
          <span>District Performance</span>
          <Target size={14} className="text-gov-saffron" />
        </div>
        
        <div className="geo-panel-body">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={DISTRICT_PERFORMANCE.slice(0, 6)} layout="vertical" margin={{ left: 0, right: 30 }}>
              <XAxis type="number" hide />
              <YAxis 
                dataKey="district" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#4b5563', fontSize: 11, fontWeight: 700 }}
                width={70}
              />
              <Tooltip 
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{ borderRadius: '4px', border: '1px solid #e0e0e0', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
              />
              <Bar 
                dataKey="index" 
                radius={[0, 2, 2, 0]} 
                barSize={20}
              >
                {DISTRICT_PERFORMANCE.slice(0, 6).map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.index >= 80 ? '#2e7d32' : entry.index >= 65 ? '#ff9800' : '#c62828'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 pt-4 border-t border-border-gray">
            <div className="grid grid-cols-3 text-center gap-2">
              <div className="bg-green-50 p-2 rounded">
                <p className="text-[10px] uppercase font-bold text-success leading-none mb-1">Top</p>
                <p className="text-sm font-black text-success leading-none">12</p>
              </div>
              <div className="bg-amber-50 p-2 rounded">
                <p className="text-[10px] uppercase font-bold text-amber-700 leading-none mb-1">Mid</p>
                <p className="text-sm font-black text-amber-700 leading-none">18</p>
              </div>
              <div className="bg-red-50 p-2 rounded">
                <p className="text-[10px] uppercase font-bold text-danger leading-none mb-1">Low</p>
                <p className="text-sm font-black text-danger leading-none">06</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Funnel */}
      <div className="geo-panel">
        <div className="geo-panel-header">
          <span>Project Lifecycle</span>
          <TrendingUp size={14} className="text-success" />
        </div>

        <div className="geo-panel-body">
          <ResponsiveContainer width="100%" height={320}>
            <FunnelChart>
              <Tooltip />
              <Funnel
                dataKey="value"
                data={FUNNEL_DATA}
                isAnimationActive
              >
                <LabelList position="right" fill="#757575" stroke="none" dataKey="name" fontSize={10} fontWeight={700} />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
          <div className="mt-4 p-3 bg-[#fafafa] rounded border border-border-gray">
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest text-center mb-1">Largest Drop-off</p>
            <p className="text-xs font-black text-gov-navy text-center uppercase tracking-tight">Fund Released → Work Started (16.7%)</p>
          </div>
        </div>
      </div>

      {/* High-Risk Monitor & GIS Map */}
      <div className="lg:col-span-2 geo-panel">
        <div className="geo-panel-header">
          <span>Geo-Spatial Intelligence</span>
          <div className="flex items-center gap-2 font-normal">
              <span className="flex items-center gap-1.5 px-2 py-0.5 bg-red-50 text-danger rounded text-[10px] font-bold border border-red-100">
                <AlertCircle size={10} />
                High Risk Peaks: 3
              </span>
          </div>
        </div>
        
        <div className="geo-panel-body grid grid-cols-1 xl:grid-cols-2 gap-6 h-[400px]">
          <div className="relative bg-white rounded border border-border-gray p-3 flex flex-col justify-between overflow-hidden">
            <MaharashtraMap />
          </div>
          
          <div className="flex flex-col h-full overflow-hidden">
             <div className="flex items-center justify-between mb-3 border-b border-border-gray pb-2">
                <span className="text-[10px] font-black uppercase text-text-muted tracking-widest leading-none">Critical Feed (AI)</span>
                <span className="text-[10px] font-bold text-gov-saffron hover:underline cursor-pointer uppercase leading-none">View All</span>
             </div>
             <div className="flex-grow overflow-y-auto space-y-3 no-scrollbar pr-1">
                {HIGH_RISK_WORKS.map((work) => (
                  <div key={work.id} className="pb-3 border-b border-gray-100 group last:border-0">
                    <div className="flex items-center justify-between mb-1.5">
                       <span className={cn(
                         "tag",
                         work.risk === 'High' ? 'tag-high' : 'tag-mid'
                       )}>{work.id} • {work.risk} Risk</span>
                       <span className="text-[10px] text-text-muted font-bold">10:42 AM</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <div className="flex-1 pr-4">
                          <p className="text-xs font-bold text-text-main line-clamp-1">{work.scheme}</p>
                          <p className="text-[10px] text-text-muted font-medium mt-0.5">{work.district} • Estimated: ₹{work.cost} Cr • {work.reason}</p>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
