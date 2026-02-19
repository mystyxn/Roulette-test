
import React, { useState } from 'react';

interface TicketStoreProps {
  currentTickets: number;
  onClose: () => void;
  onBuy: (amount: number) => void;
  onGift: (amount: number, recipient: string) => boolean;
}

const TICKET_PACKS = [
  { id: 1, amount: 5, price: '5,000', label: 'Starter Pack', icon: '🎫' },
  { id: 2, amount: 20, price: '18,000', label: 'Value Pack', discount: '10%', icon: '🎟️' },
  { id: 3, amount: 50, price: '40,000', label: 'Pro Pack', discount: '20%', icon: '💎' },
];

const TicketStore: React.FC<TicketStoreProps> = ({ currentTickets, onClose, onBuy, onGift }) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'gift'>('buy');
  const [giftAmount, setGiftAmount] = useState(5);
  const [recipient, setRecipient] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleBuy = (amount: number) => {
    setIsProcessing(true);
    // Simulate payment delay
    setTimeout(() => {
      onBuy(amount);
      setIsProcessing(false);
      setStatusMessage({ type: 'success', text: `${amount}장의 이용권이 충전되었습니다!` });
      setTimeout(() => setStatusMessage(null), 3000);
    }, 1200);
  };

  const handleGift = () => {
    if (!recipient.trim()) {
      setStatusMessage({ type: 'error', text: '선물할 친구의 닉네임을 입력해주세요.' });
      return;
    }
    if (currentTickets < giftAmount) {
      setStatusMessage({ type: 'error', text: '잔여 이용권이 부족합니다.' });
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const success = onGift(giftAmount, recipient);
      setIsProcessing(false);
      if (success) {
        setStatusMessage({ type: 'success', text: `${recipient}님에게 이용권 ${giftAmount}장을 선물했습니다!` });
        setRecipient('');
        setTimeout(() => setStatusMessage(null), 3000);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">🏪</span>
            이용권 스토어
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex border-b border-slate-800">
          <button
            onClick={() => setActiveTab('buy')}
            className={`flex-1 py-4 text-sm font-bold transition-all ${activeTab === 'buy' ? 'text-indigo-400 border-b-2 border-indigo-400 bg-indigo-500/5' : 'text-slate-500 hover:text-slate-300'}`}
          >
            구매하기
          </button>
          <button
            onClick={() => setActiveTab('gift')}
            className={`flex-1 py-4 text-sm font-bold transition-all ${activeTab === 'gift' ? 'text-purple-400 border-b-2 border-purple-400 bg-purple-500/5' : 'text-slate-500 hover:text-slate-300'}`}
          >
            선물하기
          </button>
        </div>

        <div className="p-6">
          {statusMessage && (
            <div className={`mb-4 p-3 rounded-xl text-center text-sm font-bold animate-in zoom-in-95 duration-200 ${statusMessage.type === 'success' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'}`}>
              {statusMessage.text}
            </div>
          )}

          {activeTab === 'buy' ? (
            <div className="space-y-3">
              {TICKET_PACKS.map((pack) => (
                <div key={pack.id} className="group relative bg-slate-800/50 border border-slate-700 rounded-2xl p-4 flex items-center justify-between hover:border-indigo-500/50 transition-all">
                  {pack.discount && (
                    <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg">
                      {pack.discount} SALE
                    </span>
                  )}
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{pack.icon}</span>
                    <div>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter">{pack.label}</p>
                      <p className="text-white font-black text-lg">{pack.amount} <span className="text-sm font-normal text-slate-500">Tickets</span></p>
                    </div>
                  </div>
                  <button
                    disabled={isProcessing}
                    onClick={() => handleBuy(pack.amount)}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95"
                  >
                    ₩{pack.price}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">받는 분 닉네임</label>
                <input
                  type="text"
                  placeholder="예: 행운의주인공"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">선물 수량 ({currentTickets}장 보유)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[5, 10, 20, 50].map(amt => (
                    <button
                      key={amt}
                      onClick={() => setGiftAmount(amt)}
                      className={`py-2 rounded-lg text-sm font-bold border transition-all ${giftAmount === amt ? 'bg-purple-600 border-purple-400 text-white shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}
                    >
                      {amt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={isProcessing || !recipient.trim() || currentTickets < giftAmount}
                onClick={handleGift}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-30 text-white py-4 rounded-xl font-bold transition-all shadow-xl active:scale-95 mt-4 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <>🎁 선물하기</>
                )}
              </button>
              
              <p className="text-[10px] text-slate-600 text-center italic">
                선물된 이용권은 취소가 불가능합니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketStore;
