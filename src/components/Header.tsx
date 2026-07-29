import React, { useState } from 'react';
import { Phone, MessageCircle, ShieldCheck, Settings, Menu, X, ArrowRight, Zap } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';
import { NagLogo } from './NagLogo';

interface HeaderProps {
  onOpenConsultation: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenAdminAuth?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation, activeSection, setActiveSection, onOpenAdminAuth }) => {
  const { siteConfig, isAdmin, setIsAdmin } = useSiteContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'plans', label: '요금제 비교' },
    { id: 'appliances', label: '가전/건강식품 사은품' },
    { id: 'calculator', label: '맞춤 요금 계산기' },
    { id: 'reviews', label: '실제 가입후기' },
    { id: 'posts', label: '인터넷 꿀팁/게시판' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-slate-900 text-slate-200 text-[11px] sm:text-xs py-1.5 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-2 whitespace-nowrap overflow-hidden">
          <div className="flex items-center gap-2 sm:gap-4 text-slate-300 min-w-0 truncate">
            <span className="flex items-center gap-1 font-medium truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{siteConfig.maxCashBadgeText}</span>
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-400">{siteConfig.operatingHours}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1 font-bold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteConfig.phone}</span>
            </a>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <a
              href={siteConfig.kakaoUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1 text-slate-300 hover:text-amber-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-yellow-400" />
              <span>카톡 1:1 상담</span>
            </a>
            <span className="text-slate-700">|</span>

            {/* Admin Login / Exit Button */}
            {isAdmin ? (
              <button
                onClick={() => setIsAdmin(false)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-all shadow-sm"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>관리자 모드 종료</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminAuth}
                className="flex items-center gap-1 text-slate-400 hover:text-amber-400 text-xs font-medium transition-colors"
                title="관리자 로그인"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>관리자</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group shrink-0" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <NagLogo className="w-10 h-10 sm:w-12 sm:h-12 transition-transform duration-200 group-hover:scale-105" />
            <div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>{siteConfig.siteName}</span>
                <span className="text-xs font-bold px-2.5 py-0.5 bg-amber-100 text-amber-800 rounded-full border border-amber-300/60 whitespace-nowrap">
                  공식 중개 대리점
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 ml-3 lg:ml-5 xl:ml-6 mr-auto shrink-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm xl:text-base font-bold transition-colors relative py-2 whitespace-nowrap break-keep shrink-0 ${
                  activeSection === item.id
                    ? 'text-slate-950 font-extrabold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-amber-400 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Consultation CTA Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-amber-400 font-extrabold px-4 xl:px-5 py-2.5 xl:py-3 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-xs xl:text-sm whitespace-nowrap break-keep shrink-0"
            >
              <Zap className="w-3.5 h-3.5 xl:w-4 xl:h-4 fill-amber-400 shrink-0" />
              <span className="whitespace-nowrap">3초 빠른 상담신청</span>
              <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-amber-400 shrink-0" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="메뉴 열기"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left py-2.5 px-4 rounded-lg font-bold text-base whitespace-nowrap break-keep ${
                activeSection === item.id
                  ? 'bg-amber-50 text-slate-950 border-l-4 border-amber-400'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-amber-400 text-slate-950 font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm text-base whitespace-nowrap break-keep"
            >
              <Zap className="w-5 h-5 fill-slate-950 shrink-0" />
              <span>3초 빠른 상담 신청하기</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
