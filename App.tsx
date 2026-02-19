
import React, { useState, useCallback, useRef } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import SlotMachine from './components/SlotMachine';
import ResultModal from './components/ResultModal';
import TicketStore from './components/TicketStore';
import AdminPanel from './components/AdminPanel';
import { DEFAULT_PRIZES, INITIAL_TICKETS } from './constants';
import { Prize, SpinResult } from './types';
import { getLuckyCommentary } from './services/geminiService';

const App: React.FC = () => {
  const [prizes, setPrizes] = useState<Prize[]>(DEFAULT_PRIZES);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [history, setHistory] = useState<SpinResult[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showStore, setShowStore] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [currentPrize, setCurrentPrize] = useState<Prize | null>(null);
  const [aiCommentary, setAiCommentary] = useState("");
  
  const handleSpin = useCallback(async () => {
    if (tickets <= 0 || isSpinning) return;

    setIsSpinning(true);
    setTickets(prev => prev - 1);
    setAiCommentary("행운을 당기는 중...");

    const totalWeight = prizes.reduce((acc, p) => acc + p.weight, 0);
    let random = Math.random() * totalWeight;
    let selectedPrize = prizes[0];

    for (const prize of prizes) {
      if (random < prize.weight) {
        selectedPrize = prize;
        break;
      }
      random -= prize.weight;
    }

    // Set the target prize for the slot machine
    setCurrentPrize(selectedPrize);

    const commentaryPromise = getLuckyCommentary(selectedPrize.name);
    commentaryPromise.then(commentary => {
      setAiCommentary(commentary);
    });

    // Slot machine animation duration (spin + stop stagger)
    // Spin animation starts, then stops sequentially. Total around 2.5-3 seconds.
    setTimeout(() => {
      setIsSpinning(false);
      // Wait a bit after reels stop before showing modal
      setTimeout(() => {
        setShowModal(true);
        setHistory(prev => [{ timestamp: Date.now(), prize: selectedPrize }, ...prev]);
      }, 1000);
    }, 2500);
  }, [tickets, isSpinning, prizes]);

  const handleBuyTickets = (amount: number) => {
    setTickets(prev => prev + amount);
  };

  const handleGiftTickets = (amount: number, recipient: string) => {
    if (tickets >= amount) {
      setTickets(prev => prev - amount);
      console.log(`Gifted ${amount} tickets to ${recipient}`);
      return true;
    }
    return false;
  };

  const handleSavePrizes = (updatedPrizes: Prize[]) => {
    setPrizes(updatedPrizes);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-start p-6 pb-20 relative overflow-x-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      <header className="w-full max-w-2xl text-center mt-8 mb-12 relative">
        <button 
          onClick={() => setShowAdmin(true)}
          className="absolute -top-4 -right-4 lg:-right-32 p-3 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 rounded-2xl text-slate-400 hover:text-white transition-all shadow-lg active:scale-95 group"
          title="관리자 설정"
        >
          <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
        <h1 className="text-4xl font-extrabold tracking-tighter mb-2 bg-gradient-to-r from-rose-200 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
          LUCKY SLOTS
        </h1>
        <p className="text-slate-400 text-lg">당신의 행운을 슬롯에 맡겨보세요!</p>
      </header>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="space-y-4">
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">나의 행운 게이지</h3>
            <div className="flex items-end justify-between mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">{tickets}</span>
                <span className="text-lg text-slate-500 font-bold">장</span>
              </div>
              <button 
                onClick={() => setShowStore(true)}
                className="bg-indigo-600 hover:bg-indigo-500 p-3 rounded-xl transition-all shadow-lg active:scale-90 flex items-center gap-2 text-white font-bold text-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                스토어
              </button>
            </div>
            <div className="w-full bg-slate-700/50 h-2 rounded-full overflow-hidden">
               <div 
                 className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-500" 
                 style={{ width: `${Math.min((tickets / 20) * 100, 100)}%` }}
               />
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 shadow-xl">
             <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">참여 안내</h3>
             <ul className="text-sm space-y-3 text-slate-300">
               <li className="flex gap-2 items-start">
                 <span className="text-rose-500 mt-1">✦</span>
                 <span>1회 슬롯 실행 시 이용권 1장이 소모됩니다.</span>
               </li>
               <li className="flex gap-2 items-start text-orange-400 font-bold">
                 <span className="mt-1">✦</span>
                 <span>3개의 레일이 일치하는 순간 잭팟이 터집니다!</span>
               </li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-4">
          <SlotMachine 
            prizes={prizes} 
            isSpinning={isSpinning}
            targetPrize={currentPrize}
            onStart={handleSpin}
            disabled={tickets <= 0}
          />
          <div className="mt-10 flex flex-col items-center">
            {tickets <= 0 && !isSpinning && (
              <p className="text-rose-400 font-medium animate-bounce mb-4">이용권이 소진되었습니다. 스토어를 확인하세요!</p>
            )}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl overflow-hidden shadow-xl flex flex-col h-[520px]">
          <div className="p-4 bg-slate-800/80 border-b border-slate-700 flex justify-between items-center">
            <h3 className="text-slate-200 font-bold flex items-center gap-2">잭팟 기록</h3>
            <span className="text-[10px] px-2 py-0.5 bg-slate-700 text-slate-400 rounded-full font-bold uppercase tracking-widest">{history.length} WINS</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
            {history.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-40">
                <p className="text-sm font-medium">아직 잭팟 기록이 없습니다</p>
              </div>
            ) : (
              history.map((item, idx) => (
                <div key={item.timestamp + idx} className="flex items-center gap-3 p-3.5 bg-slate-900/40 rounded-2xl border border-slate-700/40 hover:border-slate-600 transition-colors">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-2xl">
                    {item.prize.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-slate-100 truncate">{item.prize.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium">{new Date(item.timestamp).toLocaleTimeString()}</p>
                  </div>
                  {!item.prize.name.includes("꽝") && (
                    <span className="text-[9px] font-black text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full border border-yellow-500/20">WIN</span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <ResultModal 
          prize={currentPrize}
          commentary={aiCommentary}
          onClose={() => {
            setShowModal(false);
            setCurrentPrize(null);
          }}
        />
      )}

      {showStore && (
        <TicketStore 
          currentTickets={tickets}
          onClose={() => setShowStore(false)}
          onBuy={handleBuyTickets}
          onGift={handleGiftTickets}
        />
      )}

      {showAdmin && (
        <AdminPanel 
          prizes={prizes}
          onSave={handleSavePrizes}
          onClose={() => setShowAdmin(false)}
        />
      )}
      <SpeedInsights />
    </div>
  );
};

export default App;
