
import React from 'react';
import { PoemCardData } from '../types';

interface PoemCardProps {
  data: PoemCardData;
  onClose: () => void;
}

export const PoemCard: React.FC<PoemCardProps> = ({ data, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#2d1b18]/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-sm paper-texture rounded-[2rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col transform animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Header: The Crystalization */}
        <div className="p-8 text-center border-b border-stone-100 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-orange-200 rounded-b-full"></div>
          <span className="text-[10px] font-black text-orange-400 tracking-[0.4em] uppercase mb-2 block">提煉結晶</span>
          <h2 className="text-2xl font-bold text-[#4e342e] serif">{data.title}</h2>
        </div>

        {/* The Poem Section */}
        <div className="px-10 py-12 flex-1 flex flex-col items-center text-center">
          <div className="relative mb-10">
            <i className="fa-solid fa-quote-left absolute -top-6 -left-8 text-stone-100 text-6xl pointer-events-none"></i>
            <div className="poem-content whitespace-pre-wrap text-[#4e342e] text-xl leading-loose italic font-serif font-semibold relative z-10">
              {data.poem}
            </div>
            <i className="fa-solid fa-quote-right absolute -bottom-6 -right-8 text-stone-100 text-6xl pointer-events-none"></i>
          </div>

          <div className="w-full bg-[#fdfaf5] rounded-2xl p-6 mb-8 border border-stone-100 shadow-inner">
            <div className="flex items-center justify-center gap-2 mb-2">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
               <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">能量轉化紀錄</span>
            </div>
            <p className="text-[#6d4c41] text-sm leading-relaxed font-medium">
              {data.meaning}
            </p>
          </div>

          <div className="mt-auto">
            <p className="text-orange-400 text-xs font-bold tracking-widest italic mb-2">站長的溫馨寄語</p>
            <p className="text-[#8d6e63] font-bold text-sm">「 {data.blessing} 」</p>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-10 pt-0">
          <button 
            onClick={onClose}
            className="w-full py-5 bg-[#4e342e] text-[#f8f1e9] rounded-2xl font-bold hover:bg-[#3e2723] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
          >
            收下這份禮物
            <i className="fa-solid fa-heart text-xs text-rose-300"></i>
          </button>
        </div>

        {/* Close Button - Discrete */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-6 text-stone-300 hover:text-stone-500 transition-colors"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>
      </div>
    </div>
  );
};
