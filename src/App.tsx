import React, { useState } from 'react';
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
import { InternetPlan } from './types';

function MainApp() {
  const { isAdmin } = useSiteContext();
  const [activeSection, setActiveSection] = useState('plans');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [selectedPlanForConsultation, setSelectedPlanForConsultation] = useState<any>(null);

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
      />
      <Hero onOpenConsultation={handleOpenConsultation} />
      <LiveTicker />
      <CarrierTabs onSelectPlan={handleOpenConsultationWithPlan} />
      <HomeApplianceSection onOpenConsultationWithGift={handleOpenConsultationWithGift} />
      <FeeCalculator onOpenConsultationWithPlan={handleOpenConsultationFromCalculator} />
      <ReviewSection />
      <PostList onOpenConsultation={handleOpenConsultation} />
      <Footer />
      <MobileQuickBar onOpenConsultation={handleOpenConsultation} />

      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        initialPlanDetails={selectedPlanForConsultation}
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
