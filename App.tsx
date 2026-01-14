
import React, { useState, useCallback, useRef } from 'react';
import { REEL_SYMBOLS } from './constants';
import { SlotState, PoemCardData } from './types';
import { SymbolIcon } from './components/SymbolIcon';
import { PoemCard } from './components/PoemCard';
import { generatePoemCard } from './services/geminiService';

const EMOTIONS = [
  { emoji: '😢', label: '傷心', color: 'bg-blue-100' },
  { emoji: '😠', label: '憤怒', color: 'bg-red-100' },
  { emoji: '😩', label: '疲累', color: 'bg-stone-200' },
  { emoji: '😰', label: '焦慮', color: 'bg-purple-100' },
  { emoji: '💔', label: '心碎', color: 'bg-rose-100' },
  { emoji: '🌫️', label: '迷惘', color: 'bg-slate-200' },
];

const App: React.FC = () => {
  const [slotState, setSlotState] = useState<SlotState>(SlotState.IDLE);
  const [reels, setReels] = useState<number[]>([0, 1, 2]);
  const [currentPoem, setCurrentPoem] = useState<PoemCardData | null>(null);
  const [activeEmoji, setActiveEmoji] = useState<{emoji: string, id: number} | null>(null);
  const [isWinningEffect, setIsWinningEffect] = useState(false);
  
  const spinIntervals = useRef<any[]>([]);

  const stopSpinning = useCallback(async (emotionLabel: string) => {
    spinIntervals.current.forEach(clearInterval);
    spinIntervals.current = [];

    const winningSymbol = Math.floor(Math.random() * REEL_SYMBOLS.length);
    setReels([winningSymbol, winningSymbol, winningSymbol]);
    
    setSlotState(SlotState.STOPPING);

    try {
      // 根據表情符號的標籤來生成詩籤
      const card = await generatePoemCard(`使用者丟掉了「${emotionLabel}」的情緒垃圾。`);
      
      setTimeout(() => {
        setSlotState(SlotState.WIN);
        setIsWinningEffect(true);
        setTimeout(() => {
          setCurrentPoem(card);
        }, 1200);
      }, 800);

    } catch (err) {
      console.error(err);
      setSlotState(SlotState.IDLE);
    }
  }, []);

  const handleThrowEmoji = useCallback((emotion: typeof EMOTIONS[0]) => {
    if (slotState !== SlotState.IDLE) return;

    // 觸發飛入動畫
    setActiveEmoji({ emoji: emotion.emoji, id: Date.now() });

    setTimeout(() => {
      setActiveEmoji(null);
      setSlotState(SlotState.SPINNING);
      setIsWinningEffect(false);
      setCurrentPoem(null);

      const intervals = [0, 1, 2].map((reelIdx) => {
        return setInterval(() => {
          setReels(prev => {
            const next = [...prev];
            next[reelIdx] = Math.floor(Math.random() * REEL_SYMBOLS.length);
            return next;
          });
        }, 70 + reelIdx * 30);
      });

      spinIntervals.current = intervals;
      
      // 自動停止
      setTimeout(() => stopSpinning(emotion.label), 2800);
    }, 700);
  }, [slotState, stopSpinning]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative bg-[#f8f1e9]">
      
      {/* 背景裝飾 */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#d7ccc8] rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-orange-200 rounded-full blur-[100px]"></div>
      </div>

      {/* Header */}
      <div className="text-center mb-8 z-10">
        <h1 className="text-4xl font-bold text-[#4e342e] mb-2 serif tracking-tight">心情回收站</h1>
        <p className="text-[#8d6e63] font-medium opacity-80 italic">點擊下方情緒，將它們丟入回收桶</p>
      </div>

      {/* 情緒選擇區 */}
      <div className="grid grid-cols-3 gap-4 mb-12 z-20 w-full max-w-xs">
        {EMOTIONS.map((e) => (
          <button
            key={e.label}
            onClick={() => handleThrowEmoji(e)}
            disabled={slotState !== SlotState.IDLE}
            className={`
              flex flex-col items-center p-3 rounded-2xl transition-all shadow-sm
              ${e.color} hover:scale-110 active:scale-90 border-2 border-transparent
              ${slotState !== SlotState.IDLE ? 'opacity-30 grayscale cursor-not-allowed' : 'hover:border-white hover:shadow-lg'}
            `}
          >
            <span className="text-3xl mb-1">{e.emoji}</span>
            <span className="text-[10px] font-bold text-[#4e342e] opacity-60 uppercase">{e.label}</span>
          </button>
        ))}
      </div>

      {/* 飛行的表情符號動畫元素 */}
      {activeEmoji && (
        <div className="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="text-6xl animate-fly">
            {activeEmoji.emoji}
          </div>
        </div>
      )}

      {/* 垃圾桶拉霸機 (The Recycler) */}
      <div className={`relative z-10 w-full max-w-sm mb-12 transition-transform duration-200 ${slotState === SlotState.SPINNING ? 'animate-rumble' : ''}`}>
        
        {/* 垃圾桶造型殼 */}
        <div className="bg-[#4e342e] p-8 rounded-t-[4rem] rounded-b-[2rem] shadow-2xl border-b-[15px] border-[#2d1b18] relative">
          
          {/* 投入口蓋子裝飾 */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-48 h-8 bg-[#3e2723] rounded-t-full border-b-4 border-[#2d1b18] flex items-center justify-center">
            <div className="w-20 h-1 bg-[#4e342e] rounded-full"></div>
          </div>

          {/* 智慧螢幕 (拉霸區) */}
          <div className="bg-[#1a1210] p-4 rounded-3xl shadow-inner border-4 border-[#3e2723] mt-2">
            <div className="flex gap-2 h-32 overflow-hidden bg-white/5 rounded-xl">
              {reels.map((symbolIdx, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-white rounded-lg flex items-center justify-center relative overflow-hidden"
                >
                  <div className={`w-full h-full transform transition-all duration-100 ${
                    slotState === SlotState.SPINNING ? 'reel-spinning' : ''
                  }`}>
                    <SymbolIcon 
                      symbol={REEL_SYMBOLS[symbolIdx]} 
                      size="text-4xl"
                    />
                  </div>
                  {/* 螢幕反光 */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10 pointer-events-none"></div>
                </div>
              ))}
            </div>
            
            {/* 處理進度條 */}
            <div className="mt-4 px-2">
              <div className="h-1.5 w-full bg-[#2d1b18] rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-orange-400 transition-all duration-[2.5s] ease-linear ${slotState === SlotState.SPINNING ? 'w-full' : 'w-0'}`}
                ></div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[8px] text-orange-200/40 font-bold uppercase tracking-widest">Processing</span>
                <span className={`text-[8px] font-bold uppercase tracking-widest ${slotState === SlotState.SPINNING ? 'text-orange-400 animate-pulse' : 'text-orange-200/20'}`}>
                  {slotState === SlotState.SPINNING ? 'Transmuting Emotions...' : 'Ready to Recycle'}
                </span>
              </div>
            </div>
          </div>

          {/* 機器亮燈 */}
          <div className="flex justify-center gap-4 mt-6">
            {[1, 2, 3].map(i => (
              <div key={i} className={`w-2 h-2 rounded-full ${slotState === SlotState.SPINNING ? 'glow-light bg-orange-400' : 'bg-stone-700'}`}></div>
            ))}
          </div>
        </div>

        {/* 側面細節 */}
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-24 bg-[#3e2723] rounded-l-md"></div>
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2 h-24 bg-[#3e2723] rounded-r-md"></div>
      </div>

      {/* 最終詩籤卡片 */}
      {currentPoem && (
        <PoemCard 
          data={currentPoem} 
          onClose={() => {
            setCurrentPoem(null);
            setIsWinningEffect(false);
            setSlotState(SlotState.IDLE);
          }} 
        />
      )}

      {/* Footer */}
      <footer className="mt-12 text-[#a18879] text-[9px] font-bold tracking-[0.3em] uppercase opacity-60">
        Discard your stress, keep the warmth
      </footer>
    </div>
  );
};

export default App;
