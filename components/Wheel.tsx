
import React, { useMemo } from 'react';
import { Prize } from '../types';

interface WheelProps {
  prizes: Prize[];
  rotation: number;
  isSpinning: boolean;
  onStart: () => void;
  disabled: boolean;
}

const Wheel: React.FC<WheelProps> = ({ prizes, rotation, isSpinning, onStart, disabled }) => {
  const segmentAngle = 360 / prizes.length;

  const segments = useMemo(() => {
    return prizes.map((prize, index) => {
      const startAngle = index * segmentAngle;
      const endAngle = (index + 1) * segmentAngle;
      
      // Calculate SVG arc path
      const x1 = 50 + 50 * Math.cos((Math.PI * (startAngle - 90)) / 180);
      const y1 = 50 + 50 * Math.sin((Math.PI * (startAngle - 90)) / 180);
      const x2 = 50 + 50 * Math.cos((Math.PI * (endAngle - 90)) / 180);
      const y2 = 50 + 50 * Math.sin((Math.PI * (endAngle - 90)) / 180);

      const largeArcFlag = segmentAngle > 180 ? 1 : 0;
      const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

      return (
        <g key={prize.id + '-' + index}>
          <path d={pathData} fill={prize.color} stroke="#1e293b" strokeWidth="0.5" />
          <text
            x="50"
            y="20"
            fill="white"
            fontSize="3.5"
            fontWeight="bold"
            textAnchor="middle"
            transform={`rotate(${startAngle + segmentAngle / 2}, 50, 50)`}
            className="pointer-events-none select-none"
          >
            {prize.name}
          </text>
          <text
             x="50"
             y="32"
             fontSize="8"
             textAnchor="middle"
             transform={`rotate(${startAngle + segmentAngle / 2}, 50, 50)`}
             className="pointer-events-none select-none"
          >
            {prize.icon}
          </text>
        </g>
      );
    });
  }, [prizes, segmentAngle]);

  return (
    <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto group">
      {/* Pointer Indicator - Updated to a downward pointing arrow */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-12 h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path 
            d="M12 21L4 13H8V4H16V13H20L12 21Z" 
            fill="url(#pointer-gradient)" 
            stroke="white" 
            strokeWidth="1" 
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="pointer-gradient" x1="12" y1="4" x2="12" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FACC15" />
              <stop offset="1" stopColor="#EA580C" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* The Rotating Wheel */}
      <div 
        className="w-full h-full rounded-full border-8 border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden transition-transform duration-[2500ms] cubic-bezier(0.2, 0, 0, 1)"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {segments}
        </svg>
      </div>

      {/* Center Start Button */}
      <button
        onClick={onStart}
        disabled={disabled || isSpinning}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30
          w-20 h-20 rounded-full border-4 border-slate-700 shadow-xl
          flex items-center justify-center font-extrabold text-lg
          transition-all duration-200
          ${disabled || isSpinning 
            ? 'bg-slate-600 text-slate-400 cursor-not-allowed' 
            : 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 text-white hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-yellow-400/20'}
        `}
      >
        <div className="text-center">
          <div className="leading-tight">시작</div>
          <div className="text-[10px] opacity-80 font-normal">START</div>
        </div>
      </button>

      {/* Decorative Outer Ring */}
      <div className="absolute inset-0 border-[12px] border-slate-800 rounded-full pointer-events-none shadow-inner"></div>
    </div>
  );
};

export default Wheel;
