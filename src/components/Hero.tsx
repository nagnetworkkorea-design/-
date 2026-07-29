import React, { useState } from 'react';
import { Zap, CheckCircle2, Phone, Sparkles, Shield, Gift, ArrowRight } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  const { siteConfig, addLead } = useSiteContext();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carrier, setCarrier] = useState('LGU+');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('성함과 연락처를 입력해 주세요.');
      return;
    }
    addLead({
      name,
      phone,
      carrierPreference: carrier,
      planPreference: `${carrier} 500메가 + TV 추천상품`,
      preferredTime: '빠른 연락 희망',
      memo: '메인 헤더 빠른상담 양식 제출'
    });
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section className="relative bg-white pt-8 pb-16 lg:pt-12 lg:pb-20 overflow-hidden border-b border-slate-100">
      {/* Decorative Background Accent */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 rounded-full bg-amber-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-80 h-80 rounded-full bg-yellow-100/40 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Main Banner Text */}
          <div className="lg:col-span-7 space-y-6 text-slate-900">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 text-slate-900 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500" />
              <span>{siteConfig.maxCashBadgeText}</span>
            </div>

            {/* Headline */}
            <h1 className="text-base sm:text-2xl md:text-3xl lg:text-[32px] font-black text-slate-900 leading-snug tracking-tight whitespace-nowrap overflow-hidden text-ellipsis">
              {siteConfig.heroBannerTitle}
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl">
              {siteConfig.heroBannerSub}
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0">
                  <Gift className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">사은품 혜택</div>
                  <div className="text-sm font-extrabold text-slate-900">현금/가전/건강식품</div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-950 text-amber-400 flex items-center justify-center font-bold shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">가전 및 건강식품</div>
                  <div className="text-sm font-extrabold text-slate-900">100% 정품 무상 지원</div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">실시간 상담</div>
                  <div className="text-sm font-extrabold text-slate-900">{siteConfig.phone}</div>
                </div>
              </div>
            </div>

            {/* Carrier Logos Showcase Bar */}
            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs text-slate-400 font-bold mb-3 uppercase tracking-wider">
                통신 4사 정식 연동 비교 가능
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 opacity-90">
                <div className="px-3.5 py-1.5 bg-red-50 text-red-600 rounded-lg font-black text-sm border border-red-200">
                  SK broadband
                </div>
                <div className="px-3.5 py-1.5 bg-black text-white rounded-lg font-black text-sm">
                  KT olleh
                </div>
                <div className="px-3.5 py-1.5 bg-pink-50 text-pink-600 rounded-lg font-black text-sm border border-pink-200">
                  LG U+
                </div>
                <div className="px-3.5 py-1.5 bg-sky-50 text-sky-700 rounded-lg font-black text-sm border border-sky-200">
                  Skylife
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Consultation Form Card (High Converting) */}
          <div className="lg:col-span-5">
            <div className="bg-slate-950 rounded-2xl p-6 sm:p-8 shadow-xl text-white relative border-2 border-amber-400/80">
              {/* Badge */}
              <div className="absolute -top-3 left-6 bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full shadow-md uppercase tracking-wide flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-slate-950" />
                <span>30초 빠른 간편 상담 신청</span>
              </div>

              <div className="mb-5 pt-1">
                <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <span>맞춤 요금 & 현금사은품 조회</span>
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  원하시는 통신사와 연락처만 입력하시면 담당자가 즉시 최저가 혜택 안내를 드립니다.
                </p>
              </div>

              {submitted ? (
                <div className="bg-amber-400 text-slate-950 p-6 rounded-xl text-center space-y-3 animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-slate-950" />
                  <h3 className="text-lg font-extrabold">상담 신청이 완료되었습니다!</h3>
                  <p className="text-xs font-semibold">
                    담당 전문 상담원이 확인 후 빠른 시간 내에 친절히 연락드리겠습니다.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  {/* Carrier Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      희망 통신사 선택
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {['SKT', 'KT', 'LGU+', 'Skylife'].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCarrier(c)}
                          className={`py-2 px-1 rounded-lg text-xs font-extrabold transition-all border ${
                            carrier === c
                              ? 'bg-amber-400 text-slate-950 border-amber-400'
                              : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      고객 성함
                    </label>
                    <input
                      type="text"
                      placeholder="홍길동"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors placeholder:text-slate-500"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      연락처 (휴대폰 번호)
                    </label>
                    <input
                      type="tel"
                      placeholder="010-0000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors placeholder:text-slate-500"
                    />
                  </div>

                  {/* Privacy Check Disclaimer */}
                  <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>개인정보 수집 및 이용에 동의합니다 (상담용)</span>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-base active:scale-[0.99]"
                  >
                    <span>최대 사은품 혜택 확인하고 상담받기</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              )}

              <div className="mt-4 pt-3 border-t border-slate-800 text-center">
                <p className="text-[11px] text-slate-400 font-medium">
                  전화가 편하신가요? <strong className="text-amber-400 font-bold">{siteConfig.phone}</strong> (365일 상담)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
