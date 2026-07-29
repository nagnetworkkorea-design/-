export type CategoryType = '공지사항' | '인터넷꿀팁' | '가입후기' | '이벤트';

export type CarrierType = 'SKT' | 'KT' | 'LGU+' | 'Skylife';

export type SpeedType = '100M' | '500M' | '1G';

export interface SiteConfig {
  siteName: string;
  tagline: string;
  subTagline: string;
  phone: string;
  operatingHours: string;
  kakaoId: string;
  kakaoUrl: string;
  naverBlogUrl: string;
  youtubeUrl: string;
  
  // Design & Theme Settings
  primaryColor: string; // Point color hex e.g. #EAB308
  accentBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  fontStyle: 'pretendard' | 'noto' | 'system';
  heroBannerTitle: string;
  heroBannerSub: string;
  maxCashBadgeText: string;
  
  // Business Info
  companyName: string;
  ceoName: string;
  bizRegistrationNo: string;
  telecomBizNo: string;
  address: string;
  email: string;

  // Integration Settings
  formspreeUrl?: string;
  adminPassword?: string;

  // SEO Settings
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogImage: string;
  naverVerificationTag: string;
  googleVerificationTag: string;
}

export interface InternetPlan {
  id: string;
  carrier: CarrierType;
  name: string;
  speed: SpeedType;
  tvChannels: string;
  monthlyFee: number;
  cashGift: number; // In KRW (e.g. 470000)
  giftDetails: string;
  features: string[];
  isRecommended: boolean;
  isPopular?: boolean;
}

export interface Post {
  id: string;
  category: CategoryType;
  title: string;
  content: string;
  author: string;
  date: string;
  views: number;
  pinned: boolean;
  imageUrl?: string;
}

export interface ConsultationLead {
  id: string;
  name: string;
  phone: string;
  carrierPreference: string;
  planPreference: string;
  preferredTime: string;
  status: '접수완료' | '상담중' | '개통완료' | '취소됨';
  createdAt: string;
  memo?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  carrier: CarrierType;
  planName: string;
  rating: number;
  title: string;
  content: string;
  cashReceived: string;
  date: string;
  verified: boolean;
  imageUrl?: string;
}

export interface ApplianceItem {
  id: string;
  category: 'health' | 'appliance';
  brand: string;
  name: string;
  specs: string;
  tag: string;
  isPopular?: boolean;
  image: string;
}

export interface TickerItem {
  id: string;
  location: string;
  name: string;
  carrier: CarrierType;
  plan: string;
  giftAmount: string;
  timeAgo: string;
}
