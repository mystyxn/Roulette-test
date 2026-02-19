
import React, { useState, useEffect, useMemo } from 'react';
import { Prize } from '../types';

interface SlotMachineProps {
  prizes: Prize[];
  isSpinning: boolean;
  targetPrize: Prize | null;
  onStart: () => void;
  disabled: boolean;
}

const SlotMachine: React.FC<SlotMachineProps> = ({ prizes, isSpinning, targetPrize, onStart, disabled }) => {
  // We double the prizes list to create a seamless infinite loop for the reels
  const reelPrizes = useMemo(() => [...prizes, ...prizes, ...prizes], [prizes]);
  const prizeHeight = 120; // Height of each prize item in pixels

  const [reelOffsets, setReelOffsets] = useState([0, 0, 0]);
  const [stoppingReels, setStoppingReels] = useState([false, false, false]);

  useEffect(() => {
    if (isSpinning) {
      setStoppingReels([false, false, false]);
    }
  }, [isSpinning]);

  useEffect(() => {
    if (!isSpinning && targetPrize) {
      const targetIndex = prizes.findIndex(p => p.id === targetPrize.id);
      // Staggered stop logic
      const stopReel = (index: number) => {
        setStoppingReels(prev => {
          const next = [...prev];
          next[index] = true;
          return next;
        });
        setReelOffsets(prev => {
          const next = [...prev];
          // We target the prize in the middle set of prizes for safety
          next[index] = -(prizes.length + targetIndex) * prizeHeight;
          return next;
        });
      };

      const t1 = setTimeout(() => stopReel(0), 100);
      const t2 = setTimeout(() => stopReel(1), 600);
      const t3 = setTimeout(() => stopReel(2), 1100);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [isSpinning, targetPrize, prizes, prizeHeight]);

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Outer Machine Frame */}
      <div className="bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 p-4 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-slate-600 relative overflow-hidden">
        
        {/* Lights/Decorations */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-4">
           {[...Array(5)].map((_, i) => (
             <div key={i} className={`w-2 h-2 rounded-full ${isSpinning ? 'animate-pulse bg-yellow-400' : 'bg-slate-600'}`} />
           ))}
        </div>

        {/* Reels Container */}
        <div className="relative bg-slate-950 rounded-2xl border-8 border-slate-900 flex gap-2 p-2 overflow-hidden h-[360px] slot-reel-container shadow-inner">
          {[0, 1, 2].map((reelIdx) => (
            <div key={reelIdx} className="flex-1 relative bg-slate-900/50 rounded-xl overflow-hidden">
              <div 
                className={`flex flex-col transition-transform duration-[1500ms] cubic-bezier(0.15, 0, 0.15, 1) 
                  ${isSpinning && !stoppingReels[reelIdx] ? 'animate-reel-spin reel-blur' : ''}`}
                style={{ 
                  transform: isSpinning && !stoppingReels[reelIdx] ? 'none' : `translateY(${reelOffsets[reelIdx]}px)` 
                }}
              >
                {reelPrizes.map((prize, pIdx) => (
                  <div 
                    key={`${reelIdx}-${pIdx}`} 
                    className="flex flex-col items-center justify-center shrink-0"
                    style={{ height: `${prizeHeight}px` }}
                  >
                    <span className="text-4xl mb-1 drop-shadow-lg">{prize.icon}</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter text-center px-1">
                      {prize.name.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Internal Shadow for each reel */}
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]" />
            </div>
          ))}

          {/* Global Slot Overlays */}
          <div className="absolute inset-0 pointer-events-none slot-gradient-overlay z-10" />
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-yellow-500/30 -translate-y-1/2 z-20" />
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={onStart}
            disabled={disabled || isSpinning}
            className={`
              relative w-28 h-28 rounded-full border-8 border-slate-800 shadow-2xl
              flex flex-col items-center justify-center font-black transition-all duration-200
              ${disabled || isSpinning 
                ? 'bg-slate-700 text-slate-500 scale-95 opacity-80 cursor-not-allowed' 
                : 'bg-gradient-to-br from-rose-500 via-orange-500 to-yellow-500 text-white hover:scale-105 active:scale-90 cursor-pointer ring-8 ring-orange-500/20 shine-effect'}
            `}
          >
            <span className="text-xl">SPIN</span>
            <span className="text-[10px] opacity-70">LUCKY</span>
          </button>
        </div>
      </div>

      {/* Side Lever Decor */}
      <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-6 h-40 hidden md:block">
        <div className="w-full h-full bg-slate-800 rounded-full relative">
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-rose-600 rounded-full shadow-lg transition-transform duration-300 ${isSpinning ? 'translate-y-28 scale-90' : 'translate-y-0'}`}>
            <div className="absolute inset-0 rounded-full bg-white/20 blur-sm" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlotMachine;
