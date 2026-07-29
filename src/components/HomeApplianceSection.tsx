import React, { useState } from 'react';
import { Tv, Sparkles, Check, Gift, Truck, ShieldCheck, ArrowRight, Laptop, Flame } from 'lucide-react';

interface HomeApplianceSectionProps {
  onOpenConsultationWithGift?: (giftName: string) => void;
}

interface ApplianceItem {
  id: string;
  category: 'TV' | 'LIFESTYLE' | 'CLEANER' | 'HEALTH';
  name: string;
  brand: string;
  specs: string;
  tag: string;
  isPopular?: boolean;
  image: string;
  fallbackImage: string;
}

const applianceList: ApplianceItem[] = [
  {
    id: 'health-hongsam',
    category: 'HEALTH',
    name: '정관장 에브리타임 오리지널 10ml 30포 [쇼핑백 동봉]',
    brand: 'KGC인삼공사 정품',
    specs: '6년근 100% 프리미엄 홍삼농축액 / 면역력 증진 & 피로 개선 / 전용 쇼핑백 동봉',
    tag: '건강 선물 1위',
    isPopular: true,
    image: '/images/jung_kwan_jang_everytime.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'health-orthomol',
    category: 'HEALTH',
    name: '동아제약 오쏘몰 이뮨 30일분',
    brand: '동아제약 공식수입 정품',
    specs: '독일 프리미엄 멀티비타민 / 비타민A·C·E·K·아이언 종합배합 / 활력 충전',
    tag: '인기 건강기능식품',
    isPopular: true,
    image: '/images/orthomol_immun.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'health-chimhyang',
    category: 'HEALTH',
    name: '종근당건강 락토핏 생유산균 골드 2g 50포',
    brand: '종근당건강 공식정품',
    specs: '대한민국 1등 유산균 / LACTO-5X™ 특허제법 / 온가족 장건강 2g x 50포',
    tag: '유산균 1위',
    isPopular: true,
    image: '/images/lactofit_gold.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'samsung-tv-65',
    category: 'TV',
    name: '삼성 65인치 4K Crystal UHD TV',
    brand: '삼성전자 정품',
    specs: '65인치 (163cm) / 4K UHD / 스마트 TV / 슬림 베젤',
    tag: 'BEST 1위 사은품',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80',
    fallbackImage: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'lg-stanbyME',
    category: 'LIFESTYLE',
    name: 'LG 스탠바이미 (27Art10)',
    brand: 'LG전자 정품',
    specs: '27인치 풀HD / 무선 이동식 스크린 / 터치스크린 / 무빙휠',
    tag: '초인기 대세 가전',
    isPopular: false,
    image: '/images/lg_stanbyme.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'lg-dryer-9kg',
    category: 'LIFESTYLE',
    name: 'LG 트롬 인버터 리빙 건조기 9kg',
    brand: 'LG전자 정품',
    specs: '듀얼 인버터 히트펌프 / 위생 살균 / 스마트케어 기능',
    tag: '주부 추천 1위',
    isPopular: false,
    image: '/images/lg_trom_dryer.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'samsung-robot-vacuum',
    category: 'CLEANER',
    name: '삼성 비스포크 제트 봇 AI 로봇청소기',
    brand: '삼성전자 정품',
    specs: '스마트 자율주행 / 먼지비움 청정스테이션 / 음성인식',
    tag: '프리미엄 신제품',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80',
    fallbackImage: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'nintendo-switch-oled',
    category: 'LIFESTYLE',
    name: '닌텐도 스위치 OLED 스페셜 패키지',
    brand: '한국닌텐도 정품',
    specs: '7.0인치 OLED 화면 / 휴대용 & TV 연결 겸용 / 인기 타이틀 포함',
    tag: '가족 인기 최고',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=600&q=80',
    fallbackImage: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=600&q=80'
  }
];

export const HomeApplianceSection: React.FC<HomeApplianceSectionProps> = ({
  onOpenConsultationWithGift
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const filteredItems = activeCategory === 'ALL'
    ? applianceList
    : applianceList.filter((item) => item.category === activeCategory);

  const handleSelectGift = (giftName: string) => {
    if (onOpenConsultationWithGift) {
      onOpenConsultationWithGift(giftName);
    }
  };

  return (
    <section id="appliances" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            <span>최신 가전 & 건강기능식품 사은품 100% 지원</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            현금 지원 OR <span className="text-amber-600 underline decoration-amber-400 underline-offset-4">최신 가전 · 건강기능식품</span> 100% 혜택 증정!
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed break-keep">
            인터넷 + TV 신규 가입 시, 당일 현금 지원금 또는 삼성·LG 최신 가전제품, 정관장 홍삼 및 건강기능식품 선물세트 중 원하시는 혜택을 100% 지원해 드립니다.
          </p>
        </div>

        {/* Feature Badges Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">100% 정품 보장</div>
              <div className="text-sm font-black text-slate-900">전국 무료 배송 & 전문 설치 지원</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">공식 제조사 A/S</div>
              <div className="text-sm font-black text-slate-900">삼성/LG/정관장 정품 무상 보증</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">맞춤 선택 지원</div>
              <div className="text-sm font-black text-slate-900">현금 / 최신가전 / 건강식품 선택</div>
            </div>
          </div>
        </div>

        {/* Category Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: 'ALL', label: '전체 사은품' },
            { id: 'TV', label: '삼성/LG 대형 TV' },
            { id: 'LIFESTYLE', label: '스탠바이미/건조기/게임기' },
            { id: 'CLEANER', label: '로봇/무선 청소기' },
            { id: 'HEALTH', label: '건강기능식품·홍삼·선물세트' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border ${
                activeCategory === cat.id
                  ? 'bg-slate-950 text-amber-400 border-slate-950 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Appliance Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl overflow-hidden flex flex-col justify-between ${
                item.isPopular
                  ? 'border-2 border-amber-400 ring-2 ring-amber-400/20'
                  : 'border-slate-200'
              }`}
            >
              <div>
                {/* Product Image Box */}
                <div className="relative h-48 bg-slate-100 overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = item.fallbackImage || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80';
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-extrabold px-3 py-1 rounded-full border border-amber-400/40">
                    {item.brand}
                  </div>

                  {item.isPopular && (
                    <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                      <Flame className="w-3.5 h-3.5 fill-slate-950" />
                      <span>{item.tag}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-black text-slate-900 tracking-tight leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {item.specs}
                  </p>

                  <div className="flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1.5 rounded-md border border-amber-200/60">
                    <Check className="w-3.5 h-3.5 text-amber-600" />
                    <span>인터넷+TV 결합가입 시 100% 무상 증정 대상</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => handleSelectGift(item.name)}
                  className="w-full bg-slate-950 hover:bg-slate-800 text-amber-400 font-black py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-xs sm:text-sm active:scale-[0.99] shadow-sm"
                >
                  <span>이 사은품 혜택으로 상담 신청</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner callout */}
        <div className="mt-10 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white border-2 border-amber-400/80 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-black uppercase tracking-wider">
              <Gift className="w-4 h-4" />
              <span>원하시는 가전 모델이나 건강기능식품이 있으신가요?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              삼성/LG 최신 가전 & 정관장 등 건강기능식품 맞춤 사은품 상담 가능!
            </h3>
            <p className="text-xs text-slate-300">
              전문 상담사가 희망하시는 품목 및 브랜드를 확인 후 최선의 맞춤 지원 혜택을 안내해 드립니다.
            </p>
          </div>

          <button
            onClick={() => handleSelectGift('원하는 가전/건강기능식품 맞춤 상담')}
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2 text-sm"
          >
            <span>맞춤 사은품 상담 신청</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
