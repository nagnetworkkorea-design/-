import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Shield, Phone, Zap } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanDetails?: {
    carrier?: string;
    speed?: string;
    tvOption?: string;
    mobileBundle?: string;
    monthlyFee?: number;
    cashGift?: number;
  };
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialPlanDetails
}) => {
  const { siteConfig, addLead } = useSiteContext();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carrier, setCarrier] = useState(initialPlanDetails?.carrier || 'LGU+');
  const [giftChoice, setGiftChoice] = useState('당일 현금 사은품');
  const [preferredTime, setPreferredTime] = useState('언제나 가능');
  const [memo, setMemo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlanDetails?.carrier) {
      setCarrier(initialPlanDetails.carrier);
    }
  }, [initialPlanDetails]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('성함과 연락처를 입력해 주세요.');
      return;
    }

    const planPref = initialPlanDetails
      ? `${initialPlanDetails.carrier} ${initialPlanDetails.speed} (${initialPlanDetails.tvOption})`
      : `${carrier} 상담 희망`;

    const combinedMemo = `[희망 사은품: ${giftChoice}] ${memo || (initialPlanDetails ? `예상월요금: ${initialPlanDetails.monthlyFee?.toLocaleString()}원` : '')}`;

    addLead({
      name,
      phone,
      carrierPreference: carrier,
      planPreference: planPref,
      preferredTime,
      memo: combinedMemo
    });

    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMemo('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400 relative">
        {/* Top Header Bar */}
        <div className="bg-slate-950 text-white p-6 relative">
          <button
            onClick={handleResetAndClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-amber-400 p-1 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full text-xs font-black uppercase mb-2">
            <Zap className="w-3.5 h-3.5 fill-slate-950" />
            <span>엔에이지네트워크 1:1 맞춤 상담</span>
          </div>
          <h2 className="text-2xl font-black text-white">
            {initialPlanDetails ? '선택하신 요금제 상담 신청' : '인터넷 & TV 가입 빠른 상담'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            전국 최대 사은품 현금 지원 및 최저가 요금 맞춤 안내
          </p>
        </div>

        {/* Selected Plan Summary Banner if applicable */}
        {initialPlanDetails && (
          <div className="bg-amber-100/80 border-b border-amber-300 p-4 text-slate-900 text-xs font-semibold flex items-center justify-between">
            <div>
              <span className="font-extrabold text-slate-950">{initialPlanDetails.carrier} {initialPlanDetails.speed}</span>
              {initialPlanDetails.tvOption && <span> | {initialPlanDetails.tvOption}</span>}
            </div>
            {initialPlanDetails.cashGift && (
              <div className="font-black text-amber-800 text-sm">
                사은품: {(initialPlanDetails.cashGift / 10000).toLocaleString()}만원 지원
              </div>
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-amber-500 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-slate-900">상담 신청 접수 완료!</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed max-w-sm mx-auto">
                신청하신 정보가 담당 매니저에게 전달되었습니다.<br />
                약속드린 대로 최저가 요금과 최대 현금 지원을 안내해 드리겠습니다.
              </p>
              <button
                onClick={handleResetAndClose}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-8 py-3 rounded-xl shadow-md text-sm transition-all"
              >
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Carrier Selection */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  희망 통신사
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['SKT', 'KT', 'LGU+', 'Skylife'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCarrier(c)}
                      className={`py-2 text-xs font-extrabold rounded-xl border transition-all ${
                        carrier === c
                          ? 'bg-amber-400 text-slate-950 border-amber-400 font-black shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gift Preference Selector */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  희망 사은품 혜택 선택
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: '당일 현금 사은품', label: '💵 당일 현금' },
                    { id: '최신 가전 사은품', label: '📺 최신 가전' },
                    { id: '건강기능식품 사은품', label: '🌿 건강기능식품' },
                    { id: '상담 후 결정', label: '🤝 상담 후 결정' },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGiftChoice(g.id)}
                      className={`py-2 px-1 text-xs font-extrabold rounded-xl border transition-all ${
                        giftChoice === g.id
                          ? 'bg-slate-950 text-amber-400 border-slate-950 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    고객 성함 *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    연락처 *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="010-0000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Preferred Call Time */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  통화 희망 시간대
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-400"
                >
                  <option value="언제나 가능">언제나 가능 (빠른 전화 희망)</option>
                  <option value="오전 (09:00 ~ 12:00)">오전 (09:00 ~ 12:00)</option>
                  <option value="점심시간 (12:00 ~ 13:00)">점심시간 (12:00 ~ 13:00)</option>
                  <option value="오후 (13:00 ~ 18:00)">오후 (13:00 ~ 18:00)</option>
                  <option value="퇴근후 (18:00 이후)">퇴근후 (18:00 이후)</option>
                </select>
              </div>

              {/* Memo */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">
                  문의 사항 / 요청 메모 (선택)
                </label>
                <textarea
                  rows={2}
                  placeholder="예: 기존 KT 약정 만료 예정, 결합 할인 및 사은품 입금 시간 문의"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <Shield className="w-4 h-4 text-amber-500 shrink-0" />
                <span>고객님의 소중한 개인정보는 상담 완료 후 안전하게 파기됩니다.</span>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-4 rounded-xl shadow-lg transition-all text-base flex items-center justify-center gap-2 active:scale-[0.99]"
              >
                <span>상담 신청서 제출하기</span>
              </button>
            </form>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>직통 전화 문의: <strong className="text-slate-900">{siteConfig.phone}</strong></span>
            <span>평일 09:00~19:00</span>
          </div>
        </div>
      </div>
    </div>
  );
};
