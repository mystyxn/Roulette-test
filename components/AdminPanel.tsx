
import React, { useState, useMemo } from 'react';
import { Prize } from '../types';

interface AdminPanelProps {
  prizes: Prize[];
  onSave: (updatedPrizes: Prize[]) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ prizes, onSave, onClose }) => {
  const [localPrizes, setLocalPrizes] = useState<Prize[]>([...prizes]);

  const totalWeight = useMemo(() => 
    localPrizes.reduce((acc, p) => acc + (Number(p.weight) || 0), 0), 
  [localPrizes]);

  const handleUpdate = (id: number, field: keyof Prize, value: string | number) => {
    setLocalPrizes(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSave = () => {
    onSave(localPrizes.map(p => ({ ...p, weight: Number(p.weight) || 1 })));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-700 rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-300">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-800/20">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-3">
              <span className="p-2 bg-rose-500/20 text-rose-400 rounded-xl">⚙️</span>
              이벤트 관리자 설정
            </h2>
            <p className="text-slate-500 text-xs mt-1 font-medium">상품 정보와 당첨 확률(가중치)을 실시간으로 조정합니다.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full hover:bg-slate-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-4">
          <div className="grid grid-cols-12 gap-4 px-4 py-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
            <div className="col-span-1 text-center">Icon</div>
            <div className="col-span-5">상품명</div>
            <div className="col-span-3">가중치 (Weight)</div>
            <div className="col-span-3 text-right">확률 (%)</div>
          </div>

          <div className="space-y-2">
            {localPrizes.map((prize) => {
              const probability = totalWeight > 0 ? ((prize.weight / totalWeight) * 100).toFixed(1) : "0";
              return (
                <div key={prize.id} className="grid grid-cols-12 gap-4 items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-4 rounded-2xl border border-slate-700/50">
                  <div className="col-span-1">
                    <input
                      type="text"
                      value={prize.icon}
                      onChange={(e) => handleUpdate(prize.id, 'icon', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg text-center p-2 text-xl focus:ring-2 focus:ring-rose-500/50 outline-none"
                    />
                  </div>
                  <div className="col-span-5">
                    <input
                      type="text"
                      value={prize.name}
                      onChange={(e) => handleUpdate(prize.id, 'name', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-rose-500/50 outline-none"
                    />
                  </div>
                  <div className="col-span-3">
                    <input
                      type="number"
                      min="1"
                      value={prize.weight}
                      onChange={(e) => handleUpdate(prize.id, 'weight', parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-rose-400 font-bold focus:ring-2 focus:ring-rose-500/50 outline-none"
                    />
                  </div>
                  <div className="col-span-3 text-right">
                    <span className="text-xs font-black text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
                      {probability}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-8 bg-slate-800/40 border-t border-slate-800 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-4 px-6 rounded-2xl font-bold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-all active:scale-95"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="flex-[2] py-4 px-6 rounded-2xl font-black text-white bg-gradient-to-r from-rose-500 to-orange-600 hover:from-rose-400 hover:to-orange-500 transition-all shadow-xl shadow-rose-900/20 active:scale-95"
          >
            설정 저장하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
