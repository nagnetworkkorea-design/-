import React, { useState } from 'react';
import { Phone, MessageCircle, Zap, Lock } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';
import { NagLogo } from './NagLogo';

interface FooterProps {
  onOpenAdminAuth?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminAuth }) => {
  const { siteConfig, isAdmin, setIsAdmin } = useSiteContext();
  const [clickCount, setClickCount] = useState(0);

  const handleSecretClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (nextCount >= 3) {
      setClickCount(0);
      if (onOpenAdminAuth) {
        onOpenAdminAuth();
      }
    }

    // Reset click count after 3 seconds
    setTimeout(() => {
      setClickCount(0);
    }, 3000);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-24 lg:pb-16 border-t-4 border-amber-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Highlight Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-amber-400 font-extrabold text-sm">
              <Zap className="w-5 h-5 fill-amber-400" />
              <span>{siteConfig.siteName} 친절 고객센터</span>
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {siteConfig.phone}
            </div>
            <p className="text-xs text-slate-400 font-medium">
              운영시간: {siteConfig.operatingHours}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              <span>전화 상담 연결</span>
            </a>
            <a
              href={siteConfig.kakaoUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>카카오톡 플러스친구</span>
            </a>
          </div>
        </div>

        {/* Business & Legal Information */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-5 space-y-3">
            <div className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
              <NagLogo className="w-10 h-10" />
              <span className="text-amber-400">{siteConfig.siteName}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              엔에이지네트워크는 방송통신위원회 가이드라인을 철저히 준수하는 SK, KT, LGU+, 스카이라이프 공식 가입 중개 대리점입니다. 고객님의 통신 요금 절감과 정직한 사은품 지급을 최우선으로 합니다.
            </p>
            {isAdmin && (
              <div className="pt-2">
                <button
                  onClick={() => setIsAdmin(false)}
                  className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                >
                  <span>[관리자 모드 종료]</span>
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-7 space-y-2 text-xs text-slate-400 leading-relaxed border-t md:border-t-0 border-slate-800 pt-4 md:pt-0">
            <div className="font-bold text-slate-200 mb-2">사업자 정보 안내</div>
            <p>상호명: {siteConfig.companyName} | 대표자: {siteConfig.ceoName}</p>
            <p>사업자등록번호: {siteConfig.bizRegistrationNo} | 통신판매업신고: {siteConfig.telecomBizNo}</p>
            <p>주소: {siteConfig.address}</p>
            <p>대표 이메일: {siteConfig.email} | 대표전화: {siteConfig.phone}</p>
            <div className="pt-2 flex items-center justify-between">
              <p
                onClick={handleSecretClick}
                className="text-[11px] text-slate-500 cursor-pointer select-none hover:text-slate-400 transition-colors"
                title="Triple click for admin access"
              >
                Copyright © {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.
              </p>
              <button
                onClick={onOpenAdminAuth}
                aria-label="Admin Access"
                className="text-xs text-slate-500 hover:text-amber-400 font-medium transition-all flex items-center gap-1 p-1"
              >
                <Lock className="w-3 h-3 text-amber-400/80" />
                <span>관리자 로그인</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
