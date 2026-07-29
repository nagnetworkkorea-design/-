import React, { useState, useEffect } from 'react';
import { SiteProvider, useSiteContext } from './context/SiteContext';
import { SEOHead } from './components/SEOHead';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LiveTicker } from './components/LiveTicker';
import { CarrierTabs } from './components/CarrierTabs';
import { HomeApplianceSection } from './components/HomeApplianceSection';
import { FeeCalculator } from './components/FeeCalculator';
import { ReviewSection } from './components/ReviewSection';
import { PostList } from './components/PostList';
import { Footer } from './components/Footer';
import { MobileQuickBar } from './components/MobileQuickBar';
import { ConsultationModal } from './components/ConsultationModal';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { AdminAuthModal } from './components/Admin/AdminAuthModal';
import { InternetPlan } from './types';

function MainApp() {
  const { isAdmin } = useSiteContext();
  const [activeSection, setActiveSection] = useState('plans');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);
  const [selectedPlanForConsultation, setSelectedPlanForConsultation] = useState<any>(null);

  // Auto-detect ?admin query parameter or Ctrl+Shift+A shortcut
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('admin')) {
      setIsAdminAuthOpen(true);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminAuthOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenConsultation = () => {
    setSelectedPlanForConsultation(null);
    setIsConsultationModalOpen(true);
  };

  const handleOpenConsultationWithPlan = (plan: InternetPlan) => {
    setSelectedPlanForConsultation({
      carrier: plan.carrier,
      speed: plan.speed,
      tvOption: plan.tvChannels,
      monthlyFee: plan.monthlyFee,
      cashGift: plan.cashGift
    });
    setIsConsultationModalOpen(true);
  };

  const handleOpenConsultationFromCalculator = (details: any) => {
    setSelectedPlanForConsultation(details);
    setIsConsultationModalOpen(true);
  };

  const handleOpenConsultationWithGift = (giftName: string) => {
    setSelectedPlanForConsultation({
      carrier: '전 통신사 비교',
      speed: '500M 추천',
      tvOption: `사은품 희망: ${giftName}`,
      monthlyFee: 0,
      cashGift: 0
    });
    setIsConsultationModalOpen(true);
  };

  if (isAdmin) {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-400 selection:text-slate-950">
      <SEOHead />
      <Header
        onOpenConsultation={handleOpenConsultation}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenAdminAuth={() => setIsAdminAuthOpen(true)}
      />
      <Hero onOpenConsultation={handleOpenConsultation} />
      <LiveTicker />
      <CarrierTabs onSelectPlan={handleOpenConsultationWithPlan} />
      <HomeApplianceSection onOpenConsultationWithGift={handleOpenConsultationWithGift} />
      <FeeCalculator onOpenConsultationWithPlan={handleOpenConsultationFromCalculator} />
      <ReviewSection />
      <PostList onOpenConsultation={handleOpenConsultation} />
      <Footer onOpenAdminAuth={() => setIsAdminAuthOpen(true)} />
      <MobileQuickBar onOpenConsultation={handleOpenConsultation} />

      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        initialPlanDetails={selectedPlanForConsultation}
      />

      <AdminAuthModal
        isOpen={isAdminAuthOpen}
        onClose={() => setIsAdminAuthOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <MainApp />
    </SiteProvider>
  );
}
