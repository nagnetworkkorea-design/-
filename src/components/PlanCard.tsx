import React from 'react';
import { InternetPlan, CarrierType } from '../types';
import { Check, Gift, ArrowRight, Star, Wifi, Tv } from 'lucide-react';

interface PlanCardProps {
  plan: InternetPlan;
  onSelectPlan: (plan: InternetPlan) => void;
}

const carrierStyles: Record<CarrierType, { bg: string; text: string; border: string }> = {
  SKT: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' },
  KT: { bg: 'bg-slate-900', text: 'text-white', border: 'border-slate-800' },
  'LGU+': { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200' },
  Skylife: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
};

export const PlanCard: React.FC<PlanCardProps> = ({ plan, onSelectPlan }) => {
  const carrierStyle = carrierStyles[plan.carrier] || { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-300' };

  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl relative flex flex-col justify-between overflow-hidden ${
        plan.isRecommended
          ? 'border-2 border-amber-400 shadow-md ring-2 ring-amber-400/20'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Recommended Tag Badge */}
      {plan.isRecommended && (
        <div className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 text-center uppercase tracking-wider flex items-center justify-center gap-1">
          <Star className="w-3.5 h-3.5 fill-slate-950" />
          <span>인기 추천 요금제</span>
        </div>
      )}

      <div className="p-6 space-y-5">
        {/* Top Header: Carrier Badge & Speed Tag */}
        <div className="flex items-center justify-between gap-2">
          <span className={`px-3 py-1 rounded-lg text-xs font-black ${carrierStyle.bg} ${carrierStyle.text} border ${carrierStyle.border}`}>
            {plan.carrier} 공식
          </span>
          <span className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md text-xs font-extrabold flex items-center gap-1">
            <Wifi className="w-3.5 h-3.5 text-amber-500" />
            {plan.speed}
          </span>
        </div>

        {/* Plan Title */}
        <div>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug break-keep">
            {plan.name}
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1 flex items-center gap-1 break-keep">
            <Tv className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>TV: {plan.tvChannels}</span>
          </p>
        </div>

        {/* High Highlight: Cash Gift Box (Vibrant Deep Yellow Accent) */}
        <div className="bg-amber-400/15 border-2 border-amber-400 rounded-xl p-4 text-slate-900 space-y-1 relative">
          <div className="text-xs font-black text-amber-800 flex items-center gap-1 uppercase tracking-wider break-keep">
            <Gift className="w-4 h-4 text-amber-600 shrink-0" />
            <span>사은품 지원 혜택</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            {(plan.cashGift / 10000).toLocaleString()}만원
          </div>
          <p className="text-xs font-bold text-slate-800 break-keep">{plan.giftDetails}</p>
        </div>

        {/* Monthly Fee */}
        <div className="border-t border-slate-100 pt-3 flex items-baseline justify-between">
          <span className="text-xs font-bold text-slate-500">3년 약정 기준 (부가세 포함)</span>
          <div className="text-right">
            <span className="text-xs text-slate-400 font-medium">월 </span>
            <span className="text-2xl font-black text-slate-900">
              {plan.monthlyFee.toLocaleString()}
            </span>
            <span className="text-sm font-extrabold text-slate-900"> 원</span>
          </div>
        </div>

        {/* Feature List */}
        <ul className="space-y-2 border-t border-slate-100 pt-3">
          {plan.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-600">
              <Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Button */}
      <div className="p-6 pt-0">
        <button
          onClick={() => onSelectPlan(plan)}
          className={`w-full py-3.5 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-2 ${
            plan.isRecommended
              ? 'bg-slate-950 hover:bg-slate-800 text-amber-400 shadow-md'
              : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm'
          }`}
        >
          <span>이 요금제로 상담 신청</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
