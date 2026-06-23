import React from 'react';
import { TrendingUp, TrendingDown, Clock, AlertTriangle, CheckCircle2, IndianRupee, Briefcase, Zap } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface MetricCardProps {
  title: string;
  value: string;
  subtext: string;
  trend?: {
    value: number;
    isUp: boolean;
  };
  icon: React.ReactNode;
  status?: 'normal' | 'warning' | 'critical' | 'success';
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, subtext, trend, icon, status = 'normal' }) => {
  const statusColors = {
    normal: 'text-gov-navy',
    warning: 'text-amber-600',
    critical: 'text-red-600',
    success: 'text-green-600'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="geo-kpi-card group"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-[11px] font-bold text-text-muted uppercase tracking-wider">{title}</h3>
        <div className={cn("p-1.5 rounded bg-gray-50", statusColors[status])}>
          {icon}
        </div>
      </div>
      <div>
        <p className={cn("text-2xl font-black tracking-tight", statusColors[status])}>{value}</p>
        <div className="flex items-center gap-2 mt-1">
          {trend && (
            <div className={cn(
              "flex items-center gap-0.5 text-[10px] font-bold",
              trend.isUp ? "text-success" : "text-danger"
            )}>
              {trend.isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {trend.value}%
            </div>
          )}
          <p className="text-[10px] text-text-muted font-medium">{subtext}</p>
        </div>
      </div>
    </motion.div>
  );
};

export const KPICards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 px-8 pt-[11px] pb-2 bg-transparent">
      <MetricCard 
        title="Total Sanctioned"
        value="₹2.0 L Cr"
        subtext="FY 2025–26 Total"
        trend={{ value: 12, isUp: true }}
        icon={<IndianRupee size={18} />}
      />
      <MetricCard 
        title="Fund Utilization"
        value="72%"
        subtext="Target: 90% (Q4 Ref)"
        trend={{ value: 3.2, isUp: true }}
        icon={<TrendingUp size={18} />}
        status="warning"
      />
      <MetricCard 
        title="Total iPAS Works"
        value="8,00,000"
        subtext="State-wide Inventory"
        icon={<Briefcase size={18} />}
      />
      <MetricCard 
        title="Delayed Works"
        value="3,200"
        subtext="Action required: 42%"
        icon={<Clock size={18} />}
        status="critical"
      />
      <MetricCard 
        title="High-Risk (AI)"
        value="420"
        subtext="Fraud/Anomaly Flags"
        icon={<AlertTriangle size={18} />}
        status="critical"
      />
      <MetricCard 
        title="30-Day Req."
        value="₹3,800 Cr"
        subtext="Forecasted Payment"
        icon={<Zap size={18} />}
        status="warning"
      />
      <MetricCard 
        title="Districts on Track"
        value="24/36"
        subtext="Performance: 66.7%"
        icon={<CheckCircle2 size={18} />}
        status="success"
      />
      <MetricCard 
        title="Avg. Completion"
        value="214 Days"
        subtext="Approval to Finish"
        icon={<Clock size={18} />}
      />
    </div>
  );
};
