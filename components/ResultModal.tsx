
import React, { useMemo } from 'react';
import { Prize } from '../types';

interface ResultModalProps {
  prize: Prize | null;
  commentary: string;
  onClose: () => void;
}

const ResultModal: React.FC<ResultModalProps> = ({ prize, commentary, onClose }) => {
  if (!prize) return null;

  const isLose = prize.name.includes("꽝");

  // Generate some confetti pieces if it's a win
  const confettiPieces = useMemo(() => {
    if (isLose) return [];
    const pieces = [];
    const colors = ['#facc15', '#f87171', '#60a5fa', '#4ade80', '#c084fc', '#fb923c'];
    for (let i = 0; i < 50; i++) {
      const left = Math.random() * 100 + '%';
      const duration = (Math.random() * 3 + 2) + 's';
      const delay = (Math.random() * 2) + 's';
      const color = colors[Math.floor(Math.random() * colors.length)];
      pieces.push(
        <div 
          key={i} 
          className="confetti-piece" 
          style={{ 
            left, 
            backgroundColor: color, 
            animationDuration: duration,
            animationDelay: delay 
          }} 
        />
      );
    }
    return pieces;
  }, [isLose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300 overflow-hidden">
      {/* Confetti container */}
      <div className="absolute inset-0 pointer-events-none">
        {confettiPieces}
      </div>

      <div className="bg-slate-900 border-2 border-slate-700 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 relative z-10">
        <div className={`h-3 w-full ${isLose ? 'bg-slate-500' : 'bg-gradient-to-r from-yellow-400 via-orange-500 to-rose-500'}`} />
        
        <div className="p-8 text-center">
          <div className="relative inline-block mb-6 h-32 w-32 flex items-center justify-center">
            {!isLose && (
              <div className="absolute inset-0 bg-yellow-400/20 blur-3xl rounded-full scale-125 animate-pulse" />
            )}
            <div className="animate-prize-pop">
              <div className={`text-7xl relative z-10 
                ${!isLose ? 'animate-prize-float animate-prize-shimmer' : ''}`}>
                {prize.icon}
              </div>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-2 text-white">
            {isLose ? '아쉬워요!' : '축하합니다!'}
          </h2>
          
          <div className="bg-slate-800/50 rounded-xl p-4 mb-6 border border-slate-700 backdrop-blur-md">
            <span className={`text-xl font-black block mb-1 ${isLose ? 'text-slate-400' : 'text-yellow-400'}`}>
              {prize.name}
            </span>
            <p className="text-slate-300 text-sm italic leading-relaxed">
              "{commentary}"
            </p>
          </div>

          <button
            onClick={onClose}
            className={`w-full py-4 px-6 rounded-xl font-bold transition-all duration-200 shadow-lg active:scale-95 ${
              isLose 
                ? 'bg-slate-700 hover:bg-slate-600 text-white' 
                : 'bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-white shine-effect'
            }`}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;
