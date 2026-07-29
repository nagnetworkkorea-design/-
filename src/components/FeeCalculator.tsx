import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, Gift, DollarSign, Smartphone } from 'lucide-react';
import { CarrierType, SpeedType } from '../types';

interface FeeCalculatorProps {
  onOpenConsultationWithPlan: (details: {
    carrier: string;
    speed: string;
    tvOption: string;
    mobileBundle: string;
    monthlyFee: number;
    cashGift: number;
  }) => void;
}

export const FeeCalculator: React.FC<FeeCalculatorProps> = ({ onOpenConsultationWithPlan }) => {
  const [carrier, setCarrier] = useState<CarrierType>('LGU+');
  const [speed, setSpeed] = useState<SpeedType>('500M');
  const [tvOption, setTvOption] = useState<'NONE' | 'BASIC' | 'PREMIUM'>('BASIC');
  const [mobileCount, setMobileCount] = useState<number>(1);

  // Calculation logic simulation for realistic Korean telecom rates
  const calculateResult = () => {
    let baseInternet = speed === '100M' ? 22000 : speed === '500M' ? 33000 : 38500;
    let tvPrice = tvOption === 'NONE' ? 0 : tvOption === 'BASIC' ? 12100 : 15400;
    let baseCash = speed === '100M' ? 300000 : speed === '500M' ? 420000 : 420000;

    if (tvOption !== 'NONE') {
      baseCash += speed === '100M' ? 100000 : 50000;
    }

    if (carrier === 'Skylife') {
      baseInternet -= 3000;
      baseCash = 350000;
    }

    // Mobile discount
    let mobileDiscount = 0;
    if (mobileCount === 1) mobileDiscount = 5500;
    else if (mobileCount === 2) mobileDiscount = 11000;
    else if (mobileCount >= 3) mobileDiscount = 16500;

    const totalMonthly = Math.max(0, baseInternet + tvPrice - mobileDiscount);

    return {
      monthlyFee: totalMonthly,
      cashGift: baseCash,
      mobileDiscount
    };
  };

  const result = calculateResult();

  const handleApplyCalculated = () => {
    const tvText = tvOption === 'NONE' ? '인터넷 단품' : tvOption === 'BASIC' ? 'TV 기본형' : 'TV 고급형(전채널)';
    const mobileText = mobileCount === 0 ? '모바일 미결합' : `모바일 ${mobileCount}회선 결합`;

    onOpenConsultationWithPlan({
      carrier,
      speed,
      tvOption: tvText,
      mobileBundle: mobileText,
      monthlyFee: result.monthlyFee,
      cashGift: result.cashGift
    });
  };

  return (
    <section id="calculator" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-10 text-white border-2 border-amber-400/80 shadow-2xl">
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              <span>실시간 요금 자동 계산기</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              나에게 딱 맞는 인터넷+TV 예상 요금 계산해 보기
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto">
              원하는 조건만 클릭하시면 결합 할인 및 지원받을 수 있는 사은품 현금을 즉시 확인해 드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Options Selection Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Carrier Choice */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                  1. 통신사 선택
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['SKT', 'KT', 'LGU+', 'Skylife'] as CarrierType[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCarrier(c)}
                      className={`py-3 px-3 rounded-xl font-extrabold text-xs transition-all border ${
                        carrier === c
                          ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md font-black scale-[1.02]'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Speed Choice */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                  2. 인터넷 속도 선택
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: '100M', label: '100M (알뜰/웹서핑)' },
                    { id: '500M', label: '500M (추천/영상/게이밍)' },
                    { id: '1G', label: '1G (초고속/방송용)' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSpeed(s.id as SpeedType)}
                      className={`py-3 px-2 rounded-xl text-xs font-extrabold transition-all border ${
                        speed === s.id
                          ? 'bg-amber-400 text-slate-950 border-amber-400 font-black scale-[1.02]'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. TV Option Choice */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                  3. TV 상품 결합 여부
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'NONE', label: '인터넷 단품' },
                    { id: 'BASIC', label: '인터넷 + TV 베이직' },
                    { id: 'PREMIUM', label: '인터넷 + TV 프리미엄' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTvOption(t.id as any)}
                      className={`py-3 px-2 rounded-xl text-xs font-extrabold transition-all border ${
                        tvOption === t.id
                          ? 'bg-amber-400 text-slate-950 border-amber-400 font-black scale-[1.02]'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Mobile Bundle Choice */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide flex items-center justify-between">
                  <span>4. 휴대폰 결합 할인</span>
                  <span className="text-amber-400 font-semibold text-[11px]">
                    동일 통신사 결합 시 추가 할인 적용
                  </span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { count: 0, label: '결합 안함' },
                    { count: 1, label: '1회선 결합' },
                    { count: 2, label: '2회선 결합' },
                    { count: 3, label: '3회선 이상' },
                  ].map((m) => (
                    <button
                      key={m.count}
                      type="button"
                      onClick={() => setMobileCount(m.count)}
                      className={`py-3 px-1 rounded-xl text-xs font-extrabold transition-all border ${
                        mobileCount === m.count
                          ? 'bg-amber-400 text-slate-950 border-amber-400 font-black scale-[1.02]'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculated Results Display Card */}
            <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-lg font-black text-amber-400 border-b border-slate-800 pb-3 flex items-center justify-between">
                  <span>시뮬레이션 계산 결과</span>
                  <span className="text-xs bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-full font-bold">
                    3년 약정/VAT 포함
                  </span>
                </h3>

                <div className="space-y-4 pt-4">
                  {/* Gift Result Option 1: Cash */}
                  <div className="bg-amber-400 text-slate-950 rounded-xl p-4 space-y-1">
                    <div className="flex justify-between items-center text-xs font-black uppercase tracking-wider">
                      <div className="flex items-center gap-1">
                        <Gift className="w-4 h-4 text-slate-950" />
                        <span>선택 1. 당일 현금 사은품</span>
                      </div>
                      <span className="bg-slate-950 text-amber-400 text-[10px] px-2 py-0.5 rounded font-black">
                        당일 100% 지급
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black tracking-tight">
                      최대 {(result.cashGift / 10000).toLocaleString()}만원
                    </div>
                  </div>

                  {/* Gift Result Option 2: Home Appliance & Health Supplement */}
                  <div className="bg-slate-950 border border-amber-400/80 text-white rounded-xl p-3.5 space-y-1">
                    <div className="flex justify-between items-center text-xs font-bold text-amber-400">
                      <span>선택 2. 최신 가전 & 건강기능식품 지원</span>
                      <span className="bg-amber-400 text-slate-950 text-[10px] px-2 py-0.5 rounded font-extrabold">
                        100% 무상 증정
                      </span>
                    </div>
                    <div className="text-sm font-black text-white">
                      삼성 TV / LG 건조기 / 스탠바이미 / 정관장 홍삼 세트 등
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">
                      * 정품 무료 배송 & 전문 기사 설치 / 정품 보증
                    </p>
                  </div>

                  {/* Monthly Fee Result */}
                  <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-2">
                    <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
                      <span>예상 월 납부 요금</span>
                      {result.mobileDiscount > 0 && (
                        <span className="text-amber-400 font-bold flex items-center gap-1">
                          <Smartphone className="w-3 h-3" />
                          월 {result.mobileDiscount.toLocaleString()}원 결합 할인 포함
                        </span>
                      )}
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white">
                      월 {result.monthlyFee.toLocaleString()} <span className="text-base font-bold text-slate-400">원</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleApplyCalculated}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base active:scale-[0.99]"
                >
                  <DollarSign className="w-5 h-5" />
                  <span>이 조건으로 사은품 상담 신청하기</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-[11px] text-center text-slate-400">
                  ※ 실제 제휴 카드 할인 추가 시 월 요금이 더욱 낮아질 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
