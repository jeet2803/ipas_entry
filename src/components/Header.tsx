import React from 'react';
import { ROLES } from '../constants/dashboardData';
import { Shield, LayoutDashboard, Search, Bell } from 'lucide-react';

interface HeaderProps {
  currentRole: string;
  setRole: (role: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRole, setRole }) => {
  const [now, setNow] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gov-navy text-white h-[65px] flex items-center justify-between px-6 border-b-4 border-gov-saffron">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 bg-white border-2 border-white rounded-full flex items-center justify-center font-bold text-gov-navy text-[10px] leading-tight text-center">
          GOVT. OF<br/>MAHA
        </div>
        <div>
          <h1 className="text-lg font-bold uppercase tracking-widest leading-none">Executive Command Center</h1>
          <p className="text-[11px] opacity-80 mt-1 uppercase tracking-wider font-medium">
            iPAS 2.0 | Real-time Governance Portal
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right border-r border-white/20 pr-6 hidden md:block">
          <div className="text-sm font-semibold tracking-tight">Shri Rajesh V. Deshmukh</div>
          <div className="text-[11px] opacity-80 font-medium">Principal Secretary to {currentRole}</div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 rounded px-3 py-1.5 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-blue-300 tracking-wider">Role</span>
            <select 
              value={currentRole}
              onChange={(e) => setRole(e.target.value)}
              className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer text-white appearance-none pr-4"
            >
              {ROLES.map(role => (
                <option key={role} value={role} className="bg-gov-navy">{role}</option>
              ))}
            </select>
          </div>
          <button className="p-2 hover:bg-white/10 rounded transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-gov-navy" />
          </button>
        </div>
      </div>
    </header>
  );
};
