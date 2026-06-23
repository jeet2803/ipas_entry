import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, ComposedChart, AreaChart, Area 
} from 'recharts';
import { FINANCIAL_CHART_DATA } from '../constants/dashboardData';
import { cn, formatCurrency } from '../lib/utils';
import { TrendingUp, AlertCircle, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export const FinancialSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      {/* Financial Flow Tracker */}
      <div className="lg:col-span-2 geo-panel">
        <div className="geo-panel-header">
          <div>
            <span>Financial Flow Tracker</span>
            <span className="text-[10px] text-text-muted ml-2 font-normal lowercase tracking-normal">State-wide Sanction vs Release vs Utilization (FY-2025)</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-50 text-success rounded text-[10px] font-bold border border-green-100">
            <TrendingUp size={12} />
            77% Utilization (Q4-Proj)
          </div>
        </div>

        <div className="geo-panel-body">
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={FINANCIAL_CHART_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis 
                  dataKey="period" 
                  axisLine={{ stroke: '#e0e0e0' }} 
                  tickLine={false} 
                  tick={{ fill: '#757575', fontSize: 11, fontWeight: 700 }} 
                />
                <YAxis 
                  axisLine={{ stroke: '#e0e0e0' }} 
                  tickLine={false} 
                  tick={{ fill: '#757575', fontSize: 11, fontWeight: 700 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '4px', border: '1px solid #e0e0e0', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
                />
                <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', fontWeight: 700 }} />
                <Bar dataKey="sanctioned" name="Sanctioned" fill="#1a237e" radius={[2, 2, 0, 0]} barSize={40} />
                <Bar dataKey="released" name="Released" fill="#3b82f6" radius={[2, 2, 0, 0]} barSize={40} />
                <Bar dataKey="utilized" name="Utilized" fill="#2e7d32" radius={[2, 2, 0, 0]} barSize={40} />
                <Line type="monotone" dataKey="utilization_pct" name="Utilization %" stroke="#ff9800" strokeWidth={3} dot={{ r: 4, fill: '#ff9800' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fund Forecasting & Stress Zones */}
      <div className="geo-panel">
        <div className="geo-panel-header">
          <span>Fund Forecasting</span>
          <span className="text-[10px] text-text-muted font-normal lowercase tracking-normal">Stress Zones (30/60/90 Day Forecast)</span>
        </div>

        <div className="geo-panel-body flex flex-col gap-6">
          <div className="p-4 bg-red-50 border border-red-100 rounded-[4px]">
            <div className="flex items-start gap-3">
              <div className="bg-danger p-1.5 rounded text-white mt-0.5">
                <AlertCircle size={16} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-danger uppercase tracking-tight">High Stress Alert</h4>
                <p className="text-[11px] text-danger/80 mt-1 leading-relaxed font-medium">
                  5 districts flagged for potential payment delays in 60-day window.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <ForecastBar label="Next 30 Days" value={3800} max={8000} percent={48} color="bg-gov-navy" />
            <ForecastBar label="Next 60 Days" value={5600} max={8000} percent={70} color="bg-gov-saffron" />
            <ForecastBar label="Next 90 Days" value={7200} max={8000} percent={90} color="bg-danger" />
          </div>

          <div className="pt-4 border-t border-border-gray">
            <div className="flex items-center justify-between text-[10px] font-bold mb-3 uppercase tracking-wider">
              <span className="text-text-muted">Action Recommendations</span>
              <span className="text-gov-saffron">AI Powered</span>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[11px] font-bold text-text-main">
                <div className="w-1.5 h-1.5 rounded-sm bg-gov-saffron" />
                Reallocate ₹450Cr from low-performing districts
              </li>
              <li className="flex items-center gap-2 text-[11px] font-bold text-text-main">
                <div className="w-1.5 h-1.5 rounded-sm bg-gov-saffron" />
                Accelerate Q4 sanction for infrastructure sector
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const ForecastBar = ({ label, value, max, percent, color }: { label: string, value: number, max: number, percent: number, color: string }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs font-bold">
      <span className="text-gray-500 uppercase tracking-tighter">{label}</span>
      <span className="text-gray-900">{formatCurrency(value)}</span>
    </div>
    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={cn("h-full rounded-full", color)} 
      />
    </div>
  </div>
);
