/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { KPICards } from './components/KPICards';
import { AIInsightStrip } from './components/AIInsightStrip';
import { FinancialSection } from './components/FinancialSection';
import { GeoSection } from './components/GeoSection';
import { BottomSection } from './components/BottomSection';
import { ContractorAgencyPerformance } from './components/ContractorAgencyPerformance';
import { AIAssistant } from './components/AIAssistant';
import { ROLES } from './constants/dashboardData';

export default function App() {
  const [currentRole, setCurrentRole] = React.useState(ROLES[0]);
  const [aiMode, setAiMode] = React.useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-orange-100 selection:text-orange-900">
      {/* Fixed Layout Elements */}
      <Header currentRole={currentRole} setRole={setCurrentRole} />
      <FilterBar aiMode={aiMode} setAiMode={setAiMode} />

      {/* Main Dashboard Content */}
      <main className="flex-grow pt-[115px]">
        {/* KPI Row and AI Strip (Top Band) - Non-Sticky (Removed sticky top-[115px] z-30) */}
        <div 
          className="bg-gov-bg/95 pb-[10px] border-b border-border-gray mb-[5px] transition-all duration-300 overflow-hidden"
          style={{ height: '222.988px' }}
        >
          <KPICards />
          <AIInsightStrip />
        </div>

        {/* Scrollable Data Sections */}
        <div className="px-8 space-y-8 pt-[5px] pb-[5px] max-w-[1920px] mx-auto">
          {/* Middle Band (Row 2-3) */}
          <FinancialSection />
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-start">
              <span className="bg-gray-50 pr-6 text-sm font-black text-[#001f3f] uppercase tracking-widest">Geo-Performance & Risk Dynamics</span>
            </div>
          </div>

          <GeoSection />

          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-start">
              <span className="bg-gray-50 pr-6 text-sm font-black text-[#001f3f] uppercase tracking-widest">Stakeholder Scorecards & Workflow Efficiency</span>
            </div>
          </div>

          {/* New Performance Component */}
          <ContractorAgencyPerformance />

          {/* Bottom Band (Row 4-5) */}
          <BottomSection />
        </div>

        {/* Footer Branding */}
        <div className="flex items-center justify-between h-[30px] px-4 text-text-muted bg-[#eee] border-t border-border-gray">
          <p className="text-[10px] font-medium">Connected to MSWAN (Maharashtra State Wide Area Network) • Secure Node MH-001</p>
          <p className="text-[10px] font-medium">Last Refreshed: Oct 24, 2023, 11:20:45 AM</p>
        </div>
      </main>

      {/* Chat AI Overlay */}
      <AIAssistant />
    </div>
  );
}
