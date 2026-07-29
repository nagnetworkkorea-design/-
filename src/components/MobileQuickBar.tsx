import React from 'react';
import { Phone, MessageCircle, Zap } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

interface MobileQuickBarProps {
  onOpenConsultation: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenConsultation }) => {
  const { siteConfig } = useSiteContext();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-slate-950/95 backdrop-blur-md border-t-2 border-amber-400 p-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:${siteConfig.phone}`}
          className="bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-700 py-2.5 px-2 rounded-xl flex flex-col items-center justify-center text-center transition-all"
        >
          <Phone className="w-4 h-4 fill-amber-400 mb-0.5" />
          <span className="text-[11px] font-black">전화상담</span>
        </a>

        <a
          href={siteConfig.kakaoUrl}
          target="_blank"
          rel="noreferrer"
          className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 py-2.5 px-2 rounded-xl flex flex-col items-center justify-center text-center transition-all"
        >
          <MessageCircle className="w-4 h-4 fill-slate-950 mb-0.5" />
          <span className="text-[11px] font-black">카톡상담</span>
        </a>

        <button
          onClick={onOpenConsultation}
          className="bg-amber-400 hover:bg-amber-300 text-slate-950 py-2.5 px-2 rounded-xl flex flex-col items-center justify-center text-center font-black shadow-md transition-all active:scale-95"
        >
          <Zap className="w-4 h-4 fill-slate-950 mb-0.5 animate-bounce" />
          <span className="text-[11px] font-black">빠른상담신청</span>
        </button>
      </div>
    </div>
  );
};
