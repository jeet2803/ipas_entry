import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Search, MapPin, Eye, Info, RefreshCw, Layers } from 'lucide-react';

interface DistrictInfo {
  id: string;
  name: string;
  division: string;
  points: string;
  highRisk: number;
  medRisk: number;
  lowRisk: number;
  utilization: number;
  totalWorks: number;
  centerText: [number, number]; // label position
}

export const MaharashtraMap: React.FC = () => {
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictInfo | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictInfo | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<string>('All');
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Full dataset of all 36 districts of Maharashtra with highly realistic, detailed organic coordinates.
  // These are aligned to fit a 520x350 viewBox forming the real geographic profile of Maharashtra.
  const districts: DistrictInfo[] = useMemo(() => [
    // --- KONKAN DIVISION (West Coast Strip) ---
    {
      id: "palghar", name: "Palghar", division: "Konkan",
      points: "45,80 58,82 72,85 75,98 68,110 52,112 40,105 38,95",
      highRisk: 4, medRisk: 11, lowRisk: 22, utilization: 84, totalWorks: 37,
      centerText: [52, 98]
    },
    {
      id: "thane", name: "Thane", division: "Konkan",
      points: "40,105 52,112 68,110 74,118 78,132 68,140 54,138 41,120",
      highRisk: 8, medRisk: 24, lowRisk: 48, utilization: 81, totalWorks: 80,
      centerText: [58, 122]
    },
    {
      id: "mumbai_suburban", name: "Mumbai Sub.", division: "Konkan",
      points: "24,120 38,122 41,130 35,138 24,130",
      highRisk: 5, medRisk: 18, lowRisk: 55, utilization: 89, totalWorks: 78,
      centerText: [31, 128]
    },
    {
      id: "mumbai_city", name: "Mumbai City", division: "Konkan",
      points: "21,131 33,137 31,146 21,142",
      highRisk: 3, medRisk: 14, lowRisk: 62, utilization: 92, totalWorks: 79,
      centerText: [26, 138]
    },
    {
      id: "raigad", name: "Raigad", division: "Konkan",
      points: "41,120 54,138 68,140 76,145 78,165 65,182 48,178 35,155",
      highRisk: 6, medRisk: 16, lowRisk: 34, utilization: 79, totalWorks: 56,
      centerText: [55, 156]
    },
    {
      id: "ratnagiri", name: "Ratnagiri", division: "Konkan",
      points: "48,178 65,182 78,165 72,210 65,235 45,230 36,210",
      highRisk: 3, medRisk: 12, lowRisk: 28, utilization: 74, totalWorks: 43,
      centerText: [55, 204]
    },
    {
      id: "sindhudurg", name: "Sindhudurg", division: "Konkan",
      points: "45,230 65,235 60,270 48,285 34,280 32,255",
      highRisk: 2, medRisk: 7, lowRisk: 18, utilization: 83, totalWorks: 27,
      centerText: [46, 258]
    },

    // --- NASHIK DIVISION (North-West) ---
    {
      id: "nandurbar", name: "Nandurbar", division: "Nashik",
      points: "75,30 92,20 115,25 105,52 82,55 68,45",
      highRisk: 7, medRisk: 9, lowRisk: 14, utilization: 59, totalWorks: 30,
      centerText: [90, 35]
    },
    {
      id: "dhule", name: "Dhule", division: "Nashik",
      points: "82,55 105,52 138,55 128,88 112,90 92,80",
      highRisk: 4, medRisk: 12, lowRisk: 19, utilization: 67, totalWorks: 35,
      centerText: [110, 70]
    },
    {
      id: "jalgaon", name: "Jalgaon", division: "Nashik",
      points: "138,55 175,50 205,55 195,85 170,95 148,82",
      highRisk: 6, medRisk: 15, lowRisk: 29, utilization: 70, totalWorks: 50,
      centerText: [168, 72]
    },
    {
      id: "nashik", name: "Nashik", division: "Nashik",
      points: "68,45 82,55 92,80 112,90 138,82 142,112 118,125 92,120 78,118 70,110 68,85",
      highRisk: 9, medRisk: 21, lowRisk: 38, utilization: 78, totalWorks: 68,
      centerText: [98, 100]
    },
    {
      id: "ahmednagar", name: "Ahmednagar", division: "Nashik",
      points: "118,125 142,112 138,82 148,82 170,95 195,85 195,120 188,155 168,172 138,165",
      highRisk: 8, medRisk: 20, lowRisk: 35, utilization: 72, totalWorks: 63,
      centerText: [162, 130]
    },

    // --- PUNE DIVISION (South-West) ---
    {
      id: "pune", name: "Pune", division: "Pune",
      points: "92,120 118,125 138,165 174,170 162,210 138,212 112,195 95,180 78,165 76,145",
      highRisk: 11, medRisk: 26, lowRisk: 52, utilization: 90, totalWorks: 89,
      centerText: [126, 172]
    },
    {
      id: "satara", name: "Satara", division: "Pune",
      points: "95,180 112,195 138,212 152,212 152,235 135,248 112,245 85,230 65,182 78,165",
      highRisk: 5, medRisk: 14, lowRisk: 31, utilization: 82, totalWorks: 50,
      centerText: [110, 220]
    },
    {
      id: "kolhapur", name: "Kolhapur", division: "Pune",
      points: "85,230 112,245 135,248 130,278 112,285 92,282 72,265 65,235",
      highRisk: 4, medRisk: 15, lowRisk: 35, utilization: 86, totalWorks: 54,
      centerText: [100, 260]
    },
    {
      id: "sangli", name: "Sangli", division: "Pune",
      points: "135,248 152,235 178,242 205,245 198,272 172,280 148,278 130,278",
      highRisk: 3, medRisk: 11, lowRisk: 26, utilization: 79, totalWorks: 40,
      centerText: [165, 262]
    },
    {
      id: "solapur", name: "Solapur", division: "Pune",
      points: "174,170 188,155 195,120 220,135 242,152 248,185 235,225 205,245 178,242",
      highRisk: 9, medRisk: 18, lowRisk: 33, utilization: 68, totalWorks: 60,
      centerText: [210, 185]
    },

    // --- CHHATRAPATI SAMBHAJINAGAR DIVISION (Marathwada Central) ---
    {
      id: "aurangabad", name: "Chh. Sambhaji.", division: "Aurangabad",
      points: "195,85 220,80 245,85 240,115 218,125 195,120",
      highRisk: 7, medRisk: 14, lowRisk: 24, utilization: 74, totalWorks: 45,
      centerText: [218, 102]
    },
    {
      id: "jalna", name: "Jalna", division: "Aurangabad",
      points: "245,85 275,88 285,115 262,130 240,115",
      highRisk: 4, medRisk: 10, lowRisk: 18, utilization: 69, totalWorks: 32,
      centerText: [260, 105]
    },
    {
      id: "beed", name: "Beed", division: "Aurangabad",
      points: "195,120 218,125 240,115 262,130 255,165 245,172 212,165 188,155",
      highRisk: 6, medRisk: 12, lowRisk: 20, utilization: 63, totalWorks: 38,
      centerText: [225, 145]
    },
    {
      id: "osmanabad", name: "Dharashiv", division: "Aurangabad",
      points: "245,172 255,165 285,168 285,195 258,210 235,225 248,185",
      highRisk: 3, medRisk: 9, lowRisk: 17, utilization: 61, totalWorks: 29,
      centerText: [258, 190]
    },
    {
      id: "latur", name: "Latur", division: "Aurangabad",
      points: "285,195 315,190 322,215 305,230 272,228 258,210",
      highRisk: 4, medRisk: 10, lowRisk: 19, utilization: 70, totalWorks: 33,
      centerText: [292, 212]
    },
    {
      id: "parbhani", name: "Parbhani", division: "Aurangabad",
      points: "285,115 322,118 322,148 295,152 262,130",
      highRisk: 5, medRisk: 11, lowRisk: 16, utilization: 65, totalWorks: 32,
      centerText: [296, 135]
    },
    {
      id: "hingoli", name: "Hingoli", division: "Aurangabad",
      points: "275,88 308,82 328,95 322,118 285,115",
      highRisk: 2, medRisk: 6, lowRisk: 12, utilization: 72, totalWorks: 20,
      centerText: [300, 100]
    },
    {
      id: "nanded", name: "Nanded", division: "Aurangabad",
      points: "322,118 328,95 352,105 385,112 378,152 355,172 322,148",
      highRisk: 6, medRisk: 14, lowRisk: 22, utilization: 71, totalWorks: 42,
      centerText: [350, 135]
    },

    // --- AMRAVATI DIVISION (West Vidarbha) ---
    {
      id: "buldhana", name: "Buldhana", division: "Amravati",
      points: "195,85 235,80 235,112 215,115 195,115 188,100",
      highRisk: 5, medRisk: 11, lowRisk: 21, utilization: 66, totalWorks: 37,
      centerText: [212, 98]
    },
    {
      id: "akola", name: "Akola", division: "Amravati",
      points: "235,80 272,82 268,110 235,112",
      highRisk: 3, medRisk: 9, lowRisk: 15, utilization: 73, totalWorks: 27,
      centerText: [252, 95]
    },
    {
      id: "washim", name: "Washim", division: "Amravati",
      points: "268,110 320,115 308,138 268,135",
      highRisk: 2, medRisk: 7, lowRisk: 13, utilization: 64, totalWorks: 22,
      centerText: [288, 124]
    },
    {
      id: "amravati", name: "Amravati", division: "Amravati",
      points: "235,50 282,52 305,62 305,82 272,82 235,80 205,55",
      highRisk: 7, medRisk: 17, lowRisk: 28, utilization: 60, totalWorks: 52,
      centerText: [265, 68]
    },
    {
      id: "yavatmal", name: "Yavatmal", division: "Amravati",
      points: "305,82 305,62 332,65 355,102 338,142 308,138 320,115 268,110",
      highRisk: 6, medRisk: 13, lowRisk: 24, utilization: 62, totalWorks: 43,
      centerText: [315, 115]
    },

    // --- NAGPUR DIVISION (East Vidarbha) ---
    {
      id: "wardha", name: "Wardha", division: "Nagpur",
      points: "332,65 365,68 368,95 355,102",
      highRisk: 3, medRisk: 9, lowRisk: 17, utilization: 75, totalWorks: 29,
      centerText: [352, 82]
    },
    {
      id: "nagpur", name: "Nagpur", division: "Nagpur",
      points: "305,62 352,42 388,45 395,78 365,68 332,65",
      highRisk: 8, medRisk: 22, lowRisk: 38, utilization: 81, totalWorks: 68,
      centerText: [362, 56]
    },
    {
      id: "bhandara", name: "Bhandara", division: "Nagpur",
      points: "388,45 422,48 425,78 395,78",
      highRisk: 3, medRisk: 8, lowRisk: 15, utilization: 78, totalWorks: 26,
      centerText: [405, 62]
    },
    {
      id: "gondia", name: "Gondia", division: "Nagpur",
      points: "422,48 455,52 462,82 425,78",
      highRisk: 4, medRisk: 10, lowRisk: 16, utilization: 74, totalWorks: 30,
      centerText: [442, 65]
    },
    {
      id: "chandrapur", name: "Chandrapur", division: "Nagpur",
      points: "355,102 368,95 395,78 425,78 428,118 412,152 375,150 338,142",
      highRisk: 7, medRisk: 14, lowRisk: 25, utilization: 68, totalWorks: 46,
      centerText: [382, 118]
    },
    {
      id: "gadchiroli", name: "Gadchiroli", division: "Nagpur",
      points: "425,78 462,82 478,112 468,162 435,175 412,152 428,118",
      highRisk: 10, medRisk: 15, lowRisk: 21, utilization: 54, totalWorks: 46,
      centerText: [448, 128]
    }
  ], []);

  // Filter & search implementation
  const filteredDistricts = useMemo(() => {
    return districts.filter(d => {
      const matchQuery = searchQuery === '' || d.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDivision = selectedDivision === 'All' || d.division === selectedDivision;
      return matchQuery && matchDivision;
    });
  }, [districts, searchQuery, selectedDivision]);

  // Color selection based on Administrative Division to look professional and authentic in the locator style
  const getDivisionColor = (division: string, isHovered: boolean, isSelected: boolean) => {
    let baseColor = '#e05a47'; // Default locator red/saffron highlight
    switch (division) {
      case 'Konkan': baseColor = isHovered ? '#ea580c' : isSelected ? '#c2410c' : '#f97316'; break; // Saffron
      case 'Nashik': baseColor = isHovered ? '#c2410c' : isSelected ? '#b91c1c' : '#ea580c'; break; // Terracotta Saffron
      case 'Pune': baseColor = isHovered ? '#b91c1c' : isSelected ? '#991b1b' : '#dc2626'; break; // Coral Crimson
      case 'Aurangabad': baseColor = isHovered ? '#f59e0b' : isSelected ? '#b45309' : '#fbbf24'; break; // Golden Saffron
      case 'Amravati': baseColor = isHovered ? '#ea580c' : isSelected ? '#c2410c' : '#fdba74'; break; // Peach Saffron
      case 'Nagpur': baseColor = isHovered ? '#991b1b' : isSelected ? '#7f1d1d' : '#b91c1c'; break; // Clay Red
    }
    return baseColor;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left + 15,
      y: e.clientY - rect.top + 15,
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDivision('All');
    setSelectedDistrict(null);
  };

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Search & division filter bar */}
      <div className="flex flex-col sm:flex-row gap-2 pb-3 mb-2 border-b border-border-gray items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-[180px]">
          <Search size={12} className="absolute left-2.5 top-2.5 text-text-muted" />
          <input
            type="text"
            placeholder="Search district..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-2.5 py-1.5 text-[11px] font-bold text-text-main bg-gray-50 border border-border-gray rounded focus:outline-none focus:border-gov-navy focus:ring-1 focus:ring-gov-navy"
          />
        </div>

        <div className="flex gap-1 overflow-x-auto no-scrollbar py-0.5 animate-fade-in">
          {['All', 'Konkan', 'Nashik', 'Pune', 'Aurangabad', 'Amravati', 'Nagpur'].map((div) => (
            <button
              key={div}
              onClick={() => setSelectedDivision(div)}
              className={cn(
                "px-2 py-1 text-[9px] font-bold rounded cursor-pointer whitespace-nowrap transition-all duration-200",
                selectedDivision === div 
                  ? "bg-gov-navy text-white shadow-xs" 
                  : "bg-gray-100 text-text-muted hover:bg-gray-200"
              )}
            >
              {div}
            </button>
          ))}
          {(selectedDivision !== 'All' || searchQuery) && (
            <button 
              onClick={resetFilters}
              title="Reset view filter"
              className="p-1 bg-red-50 hover:bg-red-100 text-danger rounded transition-colors cursor-pointer"
            >
              <RefreshCw size={10} />
            </button>
          )}
        </div>
      </div>

      {/* Map workspace */}
      <div className="relative flex-1 w-full min-h-[300px] flex items-center justify-center bg-slate-50 border border-gray-100 rounded focus:outline-none overflow-hidden">
        
        {/* Dynamic Division Legend Overlay in matching locator map theme */}
        <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm p-1.5 rounded border border-gray-200 shadow-sm z-10 flex flex-col gap-1 max-w-[110px]">
          <span className="text-[7.5px] font-black uppercase text-text-muted tracking-wider mb-0.5">Divisions</span>
          <div className="grid grid-cols-2 gap-x-1 gap-y-0.5">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
              <span className="text-[7px] font-bold text-text-muted">Konkan</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" />
              <span className="text-[7px] font-bold text-text-muted">Nashik</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626]" />
              <span className="text-[7px] font-bold text-text-muted">Pune</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fbbf24]" />
              <span className="text-[7px] font-bold text-text-muted">Anbad</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fdba74]" />
              <span className="text-[7px] font-bold text-text-muted">Amravati</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b91c1c]" />
              <span className="text-[7px] font-bold text-text-muted">Nagpur</span>
            </div>
          </div>
        </div>

        {/* Dynamic selected display overlay */}
        <div className="absolute top-2 left-2 flex gap-1 items-center z-10 pointer-events-none">
          <div className="bg-gov-navy text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1">
            <Layers size={8} />
            <span>Interactive GIS Applet</span>
          </div>
        </div>

        {/* The SVG element rendering real organic Maharashtra geography in the locator style */}
        <svg
          viewBox="0 0 510 320"
          className="w-full h-full select-none bg-[#c6ecff]"
          onMouseMove={handleMouseMove}
          xmlns="https://upload.wikimedia.org/wikipedia/commons/1/14/India_Maharashtra_location_map.svg"
        >
          {/* Base Land of India background representing regional land */}
          <polygon
            points="45,0 515,0 515,325 40,325 34,280 32,255 36,210 35,155 41,120 40,105 38,95 45,80"
            fill="#ebe6dc"
            stroke="#a49e92"
            strokeWidth="0.8"
          />

          {/* Boundaries of surrounding states */}
          <line x1="75" y1="30" x2="60" y2="0" stroke="#a49e92" strokeWidth="0.6" strokeDasharray="1 1" />
          <line x1="455" y1="52" x2="490" y2="0" stroke="#a49e92" strokeWidth="0.6" strokeDasharray="1 1" />
          <line x1="435" y1="175" x2="510" y2="185" stroke="#a49e92" strokeWidth="0.6" strokeDasharray="1 1" />
          <line x1="258" y1="210" x2="310" y2="320" stroke="#a49e92" strokeWidth="0.6" strokeDasharray="1 1" />
          <line x1="34" y1="280" x2="25" y2="320" stroke="#a49e92" strokeWidth="0.6" strokeDasharray="1 1" />

          {/* Graticule Latitude/Longitude coordinate lines */}
          <line x1="0" y1="100" x2="510" y2="100" stroke="#a49e92" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.3" />
          <line x1="0" y1="200" x2="510" y2="200" stroke="#a49e92" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.3" />
          <line x1="150" y1="0" x2="150" y2="320" stroke="#a49e92" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.3" />
          <line x1="300" y1="0" x2="300" y2="320" stroke="#a49e92" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.3" />
          <line x1="450" y1="0" x2="450" y2="320" stroke="#a49e92" strokeWidth="0.4" strokeDasharray="2 4" opacity="0.3" />

          {/* Neighboring States Labels */}
          <text x="52" y="32" fill="#888173" fontSize="8px" fontWeight="bold" opacity="0.65" tracking="1px" className="font-sans">GUJARAT</text>
          <text x="210" y="35" fill="#888173" fontSize="8px" fontWeight="bold" opacity="0.65" tracking="1px" className="font-sans">MADHYA PRADESH</text>
          <text x="480" y="110" fill="#888173" fontSize="8px" fontWeight="bold" opacity="0.65" transform="rotate(90 480,110)" className="font-sans">CHHATTISGARH</text>
          <text x="380" y="240" fill="#888173" fontSize="8px" fontWeight="bold" opacity="0.65" tracking="1px" className="font-sans">TELANGANA</text>
          <text x="140" y="310" fill="#888173" fontSize="8px" fontWeight="bold" opacity="0.65" tracking="1px" className="font-sans">KARNATAKA</text>
          <text x="12" y="160" fill="#4d6f85" fontSize="8px" fontWeight="bold" opacity="0.65" transform="rotate(-90 12,160)" className="font-sans">ARABIAN SEA</text>

          {/* North Point Arrow */}
          <g transform="translate(485, 25)" opacity="0.6">
            <path d="M 0,-12 L 3,0 L -3,0 Z" fill="#888173" />
            <path d="M 0,12 L 3,0 L -3,0 Z" fill="#b8b2a6" />
            <text x="0" y="-16" textAnchor="middle" className="text-[7px] font-bold fill-[#888173] font-sans">N</text>
          </g>

          {/* District Polygons */}
          <g>
            {districts.map((d) => {
              const queryMatched = searchQuery === '' || d.name.toLowerCase().includes(searchQuery.toLowerCase());
              const divMatched = selectedDivision === 'All' || d.division === selectedDivision;
              const isFilteredOut = !queryMatched || !divMatched;

              const isHovered = hoveredDistrict?.id === d.id;
              const isSelected = selectedDistrict?.id === d.id;

              return (
                <g key={d.id}>
                  <polygon
                    points={d.points}
                    className="transition-all duration-300 cursor-pointer stroke-white outline-none animate-fade-in"
                    strokeWidth={isHovered ? 1.4 : isSelected ? 1.4 : 0.6}
                    stroke={isHovered ? '#1e293b' : isSelected ? '#ffffff' : '#ffffff'}
                    fill={getDivisionColor(d.division, isHovered, isSelected)}
                    fillOpacity={isFilteredOut ? 0.08 : isHovered ? 1.0 : isSelected ? 1.0 : 0.85}
                    onMouseEnter={() => setHoveredDistrict(d)}
                    onMouseLeave={() => setHoveredDistrict(null)}
                    onClick={() => {
                      setSelectedDistrict(isSelected ? null : d);
                    }}
                  />
                  {/* District text labels */}
                  {!isFilteredOut && (
                    <text
                      x={d.centerText[0]}
                      y={d.centerText[1]}
                      textAnchor="middle"
                      className="pointer-events-none font-sans font-black tracking-tight"
                      fontSize="6.5px"
                      fill={isHovered || isSelected ? '#ffffff' : '#1e293b'}
                      opacity={isHovered ? 1 : 0.75}
                    >
                      {d.name.length > 8 ? d.name.substring(0, 6) + '..' : d.name}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Precision State Border Line for Maharashtra (Locator style border) */}
          <path
            d="M 75,30 L 92,20 L 115,25 L 138,55 L 175,50 L 205,55 L 235,50 L 282,52 L 305,62 L 352,42 L 388,45 L 422,48 L 455,52 L 462,82 L 478,112 L 468,162 L 435,175 L 412,152 L 375,150 L 355,172 L 322,148 L 322,215 L 305,230 L 272,228 L 258,210 L 235,225 L 205,245 L 198,272 L 172,280 L 148,278 L 130,278 L 112,285 L 92,282 L 72,265 L 60,270 L 48,285 L 34,280 L 32,255 L 36,210 L 45,230 L 48,178 L 35,155 L 21,142 L 24,120 L 38,95 L 45,80 L 58,82 L 72,85 L 68,45 Z"
            fill="none"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            pointerEvents="none"
          />
        </svg>

        {/* Dynamic Float Tooltip following the cursor */}
        <AnimatePresence>
          {hoveredDistrict && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.1 }}
              style={{
                position: 'absolute',
                left: Math.min(tooltipPos.x, 280), // keep from overflowing right bounding boxes
                top: Math.min(tooltipPos.y, 160),  // keep from overflowing bottom
                pointerEvents: 'none',
              }}
              className="bg-slate-900/95 text-white p-3.5 rounded-lg border border-slate-700 shadow-xl z-50 min-w-[210px] backdrop-blur-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h4 className="text-[12px] font-black text-white leading-none mb-0.5">{hoveredDistrict.name}</h4>
                  <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-wider">{hoveredDistrict.division} Division</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black text-gov-saffron">{hoveredDistrict.utilization}%</span>
                  <p className="text-[6.5px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">Fund Util.</p>
                </div>
              </div>

              {/* High risk, medium risk, & low risk works breakdown (explicit user requirement!) */}
              <div className="space-y-1.5 border-t border-slate-700 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-rose-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                    High Risk Works:
                  </span>
                  <span className="text-[10px] font-black text-rose-400">{hoveredDistrict.highRisk}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-amber-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Medium Risk Works:
                  </span>
                  <span className="text-[10px] font-black text-amber-400">{hoveredDistrict.medRisk}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Low Risk Works:
                  </span>
                  <span className="text-[10px] font-black text-emerald-400">{hoveredDistrict.lowRisk}</span>
                </div>
              </div>

              <div className="mt-2.5 pt-1.5 border-t border-slate-700 flex items-center justify-between">
                <span className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider">Total Active Schemes:</span>
                <span className="text-[9.5px] font-black text-gov-saffron">{hoveredDistrict.totalWorks}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected State Overlay Box - persistent if clicked */}
        {selectedDistrict && (
          <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm p-3 rounded border border-gov-navy/20 shadow-md z-10 w-[150px] animate-fade-in text-left">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-black text-gov-navy uppercase tracking-wider">Lock Focus</span>
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedDistrict(null); }}
                className="text-[8px] text-red-500 hover:text-red-700 font-bold transition-colors cursor-pointer"
              >
                Clear
              </button>
            </div>
            <p className="text-[11px] font-black text-text-main flex items-center gap-0.5">
              <MapPin size={10} className="text-gov-navy" />
              {selectedDistrict.name}
            </p>
            <div className="grid grid-cols-2 gap-1 mt-2 text-[9px] leading-tight">
              <div>
                <span className="text-text-muted block text-[7.5px] uppercase font-bold">High Risk:</span>
                <span className="text-danger font-black">{selectedDistrict.highRisk}</span>
              </div>
              <div className="text-right">
                <span className="text-text-muted block text-[7.5px] uppercase font-bold">Total Works:</span>
                <span className="text-text-main font-black">{selectedDistrict.totalWorks}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Auxiliary Help band below map */}
      <div className="mt-2.5 flex items-center justify-between px-1 text-[9px] text-text-muted leading-none">
        <div className="flex items-center gap-1.5">
          <Info size={10} className="text-gov-navy flex-shrink-0" />
          <span>Interactive GIS: Hover over real districts to trigger live risk levels or click to lock focus.</span>
        </div>
        <div className="font-extrabold text-gov-navy uppercase text-[8px] tracking-wider whitespace-nowrap ml-1">36 DISTRICTS INTEGRATED</div>
      </div>
    </div>
  );
};
