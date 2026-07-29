import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

export const LiveTicker: React.FC = () => {
  const { tickerItems } = useSiteContext();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % tickerItems.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [tickerItems]);

  if (!tickerItems || tickerItems.length === 0) return null;

  const current = tickerItems[currentIndex];

  return (
    <div className="bg-amber-400 text-slate-950 py-2 px-3 sm:px-4 overflow-hidden border-y border-amber-500/40 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-2 text-[11px] sm:text-xs md:text-sm font-bold whitespace-nowrap overflow-hidden">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wide flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            실시간 입금
          </span>
          <span className="text-slate-900 font-extrabold hidden lg:inline">
            | 개통 완료 후 당일 현금 입금 100% 진행 중
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 overflow-hidden text-slate-950 animate-fade-in shrink min-w-0">
          <span className="text-slate-800 font-bold shrink-0">{current.location}</span>
          <span className="font-extrabold text-slate-950 shrink-0">{current.name}</span>
          <span className="bg-slate-900/10 px-1.5 py-0.5 rounded text-[10px] sm:text-xs font-black shrink-0 hidden xs:inline">
            {current.carrier}
          </span>
          <span className="text-slate-950 font-black underline underline-offset-2 flex items-center gap-1 shrink-0 truncate">
            <CheckCircle className="w-3.5 h-3.5 text-slate-950 shrink-0 hidden sm:block" />
            현금 {current.giftAmount} 지급
          </span>
          <span className="text-slate-700 text-[10px] sm:text-xs font-medium flex items-center gap-0.5 shrink-0 hidden sm:flex">
            <Clock className="w-3 h-3" />
            {current.timeAgo}
          </span>
        </div>
      </div>
    </div>
  );
};
