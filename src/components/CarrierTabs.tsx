import React, { useState } from 'react';
import { useSiteContext } from '../context/SiteContext';
import { PlanCard } from './PlanCard';
import { InternetPlan, CarrierType, SpeedType } from '../types';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface CarrierTabsProps {
  onSelectPlan: (plan: InternetPlan) => void;
}

export const CarrierTabs: React.FC<CarrierTabsProps> = ({ onSelectPlan }) => {
  const { plans } = useSiteContext();
  const [selectedCarrier, setSelectedCarrier] = useState<CarrierType | 'ALL'>('ALL');
  const [selectedSpeed, setSelectedSpeed] = useState<SpeedType | 'ALL'>('ALL');

  const carriers: { id: CarrierType | 'ALL'; name: string; color: string }[] = [
    { id: 'ALL', name: '전체 통신사', color: 'bg-slate-900 text-white' },
    { id: 'SKT', name: 'SK 브로드밴드', color: 'bg-red-600 text-white' },
    { id: 'KT', name: 'KT 올레', color: 'bg-slate-900 text-white' },
    { id: 'LGU+', name: 'LG U플러스', color: 'bg-pink-600 text-white' },
    { id: 'Skylife', name: 'KT 스카이라이프', color: 'bg-sky-600 text-white' },
  ];

  const speeds: { id: SpeedType | 'ALL'; label: string }[] = [
    { id: 'ALL', label: '전체 속도' },
    { id: '100M', label: '100M (알뜰형)' },
    { id: '500M', label: '500M (추천형)' },
    { id: '1G', label: '1G (초고속)' },
  ];

  const filteredPlans = plans.filter((p) => {
    if (selectedCarrier !== 'ALL' && p.carrier !== selectedCarrier) return false;
    if (selectedSpeed !== 'ALL' && p.speed !== selectedSpeed) return false;
    return true;
  });

  return (
    <section id="plans" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026년 최신 공식 요금표</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight break-keep leading-snug">
            통신사별 요금 및 당일 사은품 한눈에 비교하기
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium max-w-2xl mx-auto break-keep leading-relaxed">
            원하시는 통신사와 인터넷 속도를 선택하시면 맞춤형 최고 사은품 혜택을 실시간 확인하실 수 있습니다.
          </p>
        </div>

        {/* Carrier Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {carriers.map((c) => {
            const isSelected = selectedCarrier === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCarrier(c.id)}
                className={`px-5 py-3 rounded-2xl text-sm font-extrabold transition-all border shadow-sm ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-400 ring-2 ring-amber-400/30 scale-105'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Speed Sub Filter */}
        <div className="flex items-center justify-center gap-2 max-w-md mx-auto bg-white p-1.5 rounded-xl border border-slate-200 shadow-inner">
          {speeds.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSpeed(s.id)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                selectedSpeed === s.id
                  ? 'bg-slate-950 text-amber-400 font-black shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Plan Cards Grid */}
        {filteredPlans.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-200">
            <p className="font-bold text-base">선택한 조건에 해당하는 요금제가 없습니다.</p>
            <p className="text-xs text-slate-400 mt-1">다른 통신사나 속도 옵션을 선택해 보세요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onSelectPlan={onSelectPlan} />
            ))}
          </div>
        )}

        {/* Bottom Guarantee Banner */}
        <div className="bg-white border-2 border-slate-950 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-black text-slate-900 flex items-center justify-center md:justify-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              <span>본사 동일 품질 + 사은품 당일 지급 100% 보장</span>
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              인터넷 품질, A/S, 기본 할인은 각 통신사 본사와 100% 동일하며 추가 사은품만 엔에이지네트워크에서 지원합니다.
            </p>
          </div>
          <a
            href="#calculator"
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-6 py-3 rounded-xl text-sm shadow-sm transition-all"
          >
            맞춤 요금 계산기로 조회가기
          </a>
        </div>
      </div>
    </section>
  );
};
