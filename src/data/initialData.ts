import { SiteConfig, InternetPlan, Post, ConsultationLead, CustomerReview, TickerItem, ApplianceItem } from '../types';
import lgStanbyMeImg from '../assets/images/lg_stanbyme_final.jpg';
import jungkwanjangImg from '../assets/images/jungkwanjang_final.jpg';
import orthomolImg from '../assets/images/orthomol_final.jpg';
import lactofitImg from '../assets/images/lactofit_final.jpg';
import samsungTvImg from '../assets/images/samsung_tv_final.jpg';
import lgDryerImg from '../assets/images/lg_dryer_final.jpg';

export const applianceImageMap: Record<string, string> = {
  'health-jungkwanjang': jungkwanjangImg,
  'health-orthomol': orthomolImg,
  'health-chimhyang': lactofitImg,
  'samsung-tv-65': samsungTvImg,
  'lg-stanbyME': lgStanbyMeImg,
  'lg-dryer-9kg': lgDryerImg,
};

export const initialSiteConfig: SiteConfig = {
  siteName: '엔에이지네트워크',
  tagline: '인터넷 & TV 가입 최대 현금 OR 최신 가전·건강기능식품 100% 지원',
  subTagline: '통신사별 최저가 요금 비교부터 현금 지원금, 최신 프리미엄 가전 및 명품 건강기능식품 사은품 혜택까지 한눈에!',
  phone: '070-4570-3263',
  operatingHours: '평일 09:00 ~ 18:00 (토,일요일/공휴일 휴무)',
  kakaoId: '엔에이지네트워크',
  kakaoUrl: 'https://pf.kakao.com',
  naverBlogUrl: 'https://blog.naver.com',
  youtubeUrl: 'https://youtube.com',

  // Design & Theme
  primaryColor: '#EAB308', // Deep Yellow / Amber
  accentBgClass: 'bg-amber-400',
  accentTextClass: 'text-amber-600',
  accentBorderClass: 'border-amber-400',
  fontStyle: 'pretendard',
  heroBannerTitle: '인터넷+TV 가입 시 최대 47만원 현금 지원 OR 최신 가전·건강기능식품 100% 증정!',
  heroBannerSub: '본사 대비 최대 혜택 보장! 당일 현금 입금 또는 삼성·LG 최신 가전, 정관장 홍삼 등 명품 건강기능식품 무료 배송 증정',
  maxCashBadgeText: '전국 최대 현금 지원 & 최신 가전 · 건강기능식품 100% 혜택 지원',

  // Business Information
  companyName: '엔에이지네트워크',
  ceoName: '황준서',
  bizRegistrationNo: '743-05-03701',
  telecomBizNo: '제 2022-경북칠곡-0176호',
  address: '경상북도 칠곡군 석적읍 북중리 3길 70',
  email: 'nag.network.korea@gmail.com',

  // Form Integration
  formspreeUrl: 'https://formspree.io/f/mwvgyddg',
  adminPassword: '1234',

  // SEO Settings
  seoTitle: '엔에이지네트워크 | 인터넷 가입 현금 지원 & 최신 가전·건강기능식품 1등 대리점',
  seoDescription: 'SKT, KT, LGU+, 스카이라이프 인터넷 TV 가입 전문 엔에이지네트워크! 전국 최대 현금 사은품 당일 지급 및 삼성/LG 최신 가전, 정관장 건강기능식품 100% 무상 증정',
  seoKeywords: '엔에이지네트워크, 인터넷가입, 인터넷가입현금지원, 최신가전사은품지원, 건강기능식품사은품, 정관장홍삼, 멀티비타민, 삼성TV사은품, LG건조기사은품, 인터넷TV결합, 현금사은품',
  ogImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
  naverVerificationTag: '<meta name="naver-site-verification" content="nag_network_naver_verify_key" />',
  googleVerificationTag: '<meta name="google-site-verification" content="nag_network_google_verify_key" />'
};

export const initialPlans: InternetPlan[] = [
  // SKT Plans
  {
    id: 'skt-100m-tv',
    carrier: 'SKT',
    name: 'SKT 100메가 + B tv 이코노미',
    speed: '100M',
    tvChannels: '184개 채널 (스마트3 셋톱박스)',
    monthlyFee: 34100,
    cashGift: 420000,
    giftDetails: '현금 37만원 + 신세계상품권 5만원',
    features: ['1~2인 가구 및 자취생 강추', '기본 와이파이 무상 제공', 'SKT 알뜰폰 결합 할인 가능', 'B tv 콘텐츠 포함'],
    isRecommended: false,
    isPopular: false
  },
  {
    id: 'skt-500m-tv',
    carrier: 'SKT',
    name: 'SKT 500메가 + B tv All (추천)',
    speed: '500M',
    tvChannels: '257개 전체 채널 (AI 셋톱박스)',
    monthlyFee: 41800,
    cashGift: 470000,
    giftDetails: '전액 현금 47만원 당일 입금',
    features: ['고화질 4K VOD & OTT 전용', 'Giga WiFi 기본 포함', 'SK 모바일 결합 시 최대 11,000원 추가 할인', 'AI 음성인식 리모컨'],
    isRecommended: true,
    isPopular: true
  },
  {
    id: 'skt-1g-tv',
    carrier: 'SKT',
    name: 'SKT 1기가 + B tv All 프리미엄',
    speed: '1G',
    tvChannels: '257개 채널 + 영화/드라마 월정액',
    monthlyFee: 47300,
    cashGift: 470000,
    giftDetails: '현금 42만원 + 백화점 상품권 5만원',
    features: ['초고속 게이밍 및 대용량 방송 전용', '최신 Giga WiFi6 제공', '가족 결합 할인 극대화'],
    isRecommended: false,
    isPopular: false
  },

  // KT Plans
  {
    id: 'kt-100m-tv',
    carrier: 'KT',
    name: 'KT 슬림 100M + 지니 TV 베이직',
    speed: '100M',
    tvChannels: '236개 채널 (지니 TV 셋톱3)',
    monthlyFee: 37400,
    cashGift: 370000,
    giftDetails: '현금 31만원 + 신세계/E마트 상품권 6만원',
    features: ['전국 최고 망 안정성', '지니 TV 최다 채널 보유', 'KT 모바일 결합 시 매월 추가 할인'],
    isRecommended: false,
    isPopular: false
  },
  {
    id: 'kt-500m-tv',
    carrier: 'KT',
    name: 'KT 베이직 500M + 지ni TV 에센스 (인기)',
    speed: '500M',
    tvChannels: '266개 최다 채널 + 넷플릭스 호환',
    monthlyFee: 44000,
    cashGift: 450000,
    giftDetails: '현금 39만원 + 상품권 6만원 당일 지급',
    features: ['대칭형 광인터넷 100% 보장', 'GiGA WiFi 6 무상 대여', '넷플릭스/디즈니+ VOD 연동'],
    isRecommended: true,
    isPopular: true
  },
  {
    id: 'kt-1g-tv',
    carrier: 'KT',
    name: 'KT 스페셜 1G + 지니 TV 에센스',
    speed: '1G',
    tvChannels: '266개 채널 (GiGA Genie3)',
    monthlyFee: 49500,
    cashGift: 450000,
    giftDetails: '전액 현금 45만원 당일 지급',
    features: ['재택근무/주식/BJ 초고속 연결', '공유기 2대 무상 지원 (M2M)', 'KT 총액 결합 할인 최우선'],
    isRecommended: false,
    isPopular: false
  },

  // LG U+ Plans
  {
    id: 'lgu-100m-tv',
    carrier: 'LGU+',
    name: 'LGU+ 백메가 + U+tv 베이직',
    speed: '100M',
    tvChannels: '212개 채널 (UHD4 셋톱박스)',
    monthlyFee: 38500,
    cashGift: 400000,
    giftDetails: '전액 현금 40만원 당일 계좌 입금',
    features: ['아이들나라 무상 기본 탑재', '기가 와이파이 무료 제공', '알뜰폰 U+망 결합 혜택 가능'],
    isRecommended: false,
    isPopular: false
  },
  {
    id: 'lgu-500m-tv',
    carrier: 'LGU+',
    name: 'LGU+ 500메가 + U+tv 프리미엄 (강력추천)',
    speed: '500M',
    tvChannels: '254개 채널 + 유튜버/아이들나라',
    monthlyFee: 44000,
    cashGift: 470000,
    giftDetails: '현금 47만원 100% 당일 입금 보장',
    features: ['넷플릭스 / 디즈니 / 티빙 자체 앱 리모컨', 'Wi-Fi 6 무상 대여', '투게더 결합 시 최대 22,000원 할인'],
    isRecommended: true,
    isPopular: true
  },
  {
    id: 'lgu-1g-tv',
    carrier: 'LGU+',
    name: 'LGU+ 1기가 + U+tv 프리미엄 디즈니+',
    speed: '1G',
    tvChannels: '254개 채널 + 디즈니플러스 팩',
    monthlyFee: 49500,
    cashGift: 470000,
    giftDetails: '현금 47만원 당일 전액 입금',
    features: ['속도제어 없는 프리미엄 기가 라인', '스마트홈 사물인터넷 연동', '모바일 무제한 결합 우대'],
    isRecommended: false,
    isPopular: false
  },

  // Skylife Plans
  {
    id: 'skylife-200m-tv',
    carrier: 'Skylife',
    name: '스카이라이프 200M + all TV (알뜰특가)',
    speed: '100M',
    tvChannels: '239개 채널 (스마트 셋톱)',
    monthlyFee: 29700,
    cashGift: 350000,
    giftDetails: '현금 35만원 지원',
    features: ['KT 망 그대로 사용하면서 최저가 요금', '무약정 같은 가성비', '스카이라이프 알뜰폰 결합 시 요금 폭탄 할인가'],
    isRecommended: true,
    isPopular: false
  }
];

export const initialPosts: Post[] = [
  {
    id: 'post-1',
    category: '공지사항',
    title: '[공지] 엔에이지네트워크 2026년 7월 현금 사은품 당일 지급 가이드라인',
    content: `안녕하세요. 엔에이지네트워크 고객지원센터입니다.

방송통신위원회 경품고시제 기준 법정 최대 지원금 준수 및 당일 입금 안내드립니다.

■ 현금 사은품 입금 시간 안내
1) 오전 개통 완료 건: 당일 오후 4시 이전 계좌 입금
2) 오후 개통 완료 건: 당일 오후 7시 이전 계좌 입금

■ 주의사항
- 개통 후 사은품 수령 계좌번호 변경 시 미리 고객센터(070-4570-3263)로 연락 주시기 바랍니다.
- 엔에이지네트워크는 허위 과장 광고 없이 100% 안심 당일 입금을 약속합니다.

감사합니다.`,
    author: '엔에이지 관리자',
    date: '2026-07-25',
    views: 1240,
    pinned: true,
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'post-2',
    category: '인터넷꿀팁',
    title: '100메가 vs 500메가 vs 1기가, 우리 집에 맞는 진짜 인터넷 속도는?',
    content: `인터넷 가입 시 가장 고민되는 부분이 바로 "몇 메가 속도를 선택할까?" 입니다.
무조건 비싼 1기가를 가입할 필요는 없습니다!

1) 100메가 (100Mbps)
- 추천: 자취생, 1인 가구, 단순 웹서핑 및 유튜브 시청
- 특징: 가장 저렴한 월 요금. OTT FHD 시청에도 무리 없음.

2) 500메가 (500Mbps) - ★가장 추천!
- 추천: 2~4인 가구, 4K 고화질 영상 시청, 고용량 게임(배틀그라운드, 로스트아크) 플레이
- 특징: 가성비 최상! 사은품 현금 혜택도 최대 금액 적용.

3) 1기가 (1000Mbps)
- 추천: BJ/유튜버, 주식 트레이더, 대용량 파일 자주 다운로드하는 전문가
- 특징: 압도적인 속도.

상담 신청 시 고객님의 휴대폰 결합 상태와 실제 사용 패턴을 분석하여 최적의 요금제를 추천해 드립니다.`,
    author: '개통전문상담원',
    date: '2026-07-22',
    views: 3520,
    pinned: true,
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'post-3',
    category: '인터넷꿀팁',
    title: '알뜰폰 쓰는데 인터넷 결합 할인 받을 수 있나요? (결합꿀팁)',
    content: `최근 알뜰폰 이용자가 늘면서 "알뜰폰도 인터넷 결합이 되나요?" 문의가 많습니다.

정답은 **'YES!'** 입니다.

1. LGU+ 참 쉬운 가족 결합 / 알뜰폰 결합
- 리블, U+알뜰모바일, 헬로모바일 등 U+망 알뜰폰 이용 시 인터넷 요금 매월 최대 13,200원 할인!

2. SKT 요금제 결합
- SKT 알뜰폰 특정 요금제 결합 가능.

3. KT 알뜰폰 동시 결합
- KT 엠모바일 등 결합 시 월 요금 차감 혜택.

엔에이지네트워크 전문 상담사와 상의하시면 놓치기 쉬운 결합 혜택까지 빠짐없이 챙겨드립니다!`,
    author: '엔에이지 매니저',
    date: '2026-07-18',
    views: 2180,
    pinned: false
  },
  {
    id: 'post-4',
    category: '이벤트',
    title: '[이벤트] 지인 추천 시 추가 현금 사은품 3만원 더! 선물 이벤트',
    content: `엔에이지네트워크 이용 후 지인에게 소개 시,
개통 완료 건당 현금 3만원을 추가 입금해 드립니다!

- 참여 방법: 상담 신청 시 추천인 성함과 연락처 전달
- 혜택: 추천인에게 현금 3만원 즉시 지급 (인원 제한 없음)
- 기간: 2026년 12월 31일까지`,
    author: '이벤트담당자',
    date: '2026-07-10',
    views: 1890,
    pinned: false
  }
];

export const initialReviews: CustomerReview[] = [
  {
    id: 'rev-1',
    author: '김*현 (부산 수영구)',
    carrier: 'LGU+',
    planName: 'LGU+ 500M + U+tv 프리미엄',
    rating: 5,
    title: '개통 당일 저녁 6시에 현금 47만원 계좌로 바로 입금됐네요!',
    content: '다른 곳은 일주일 걸린다 어쩐다 말이 많았는데 엔에이지네트워크는 개통 끝나고 전화드리니 당일 저녁에 진짜 정확히 47만원 입금되었습니다! 상담원분도 너무 친절하시고 셋톱박스 설치 기사님도 깔끔하게 작업해 주셨어요. 대만족입니다!',
    cashReceived: '470,000원 당일 입금 완료',
    date: '2026-07-27',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-2',
    author: '박*진 (대구 수성구)',
    carrier: 'SKT',
    planName: 'SKT 500M + B tv All',
    rating: 5,
    title: 'SKT 휴대폰 결합으로 월 요금 엄청 낮췄어요. 설명 진짜 잘해줌!',
    content: '기존 계약 만료되어서 갈아탔는데, 상담원님이 저한테 딱 맞는 SKT 결합 할인 적용방법 알려주셔서 매달 요금이 15,000원이나 아껴졌습니다. 사은품도 약속대로 47만원 깔끔하게 당일 입금 완료되었습니다. 친구들한테도 강추 중입니다.',
    cashReceived: '470,000원 당일 입금 완료',
    date: '2026-04-18',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-3',
    author: '이*우 (경남 창원시 성산구)',
    carrier: 'KT',
    planName: 'KT 500M + 지니 TV 베이직',
    rating: 5,
    title: 'KT 역시 속도 일정하고 끊김 없네요. 상품권이랑 현금 잘 받았습니다.',
    content: '게임 많이 해서 KT 대칭형으로 바꿨는데 진짜 끊김 없이 대만족입니다. 신세계 상품권 6만원 문자로 오고 현금 39만원 계좌 입금까지 꼼꼼히 확인해 주셨어요. 가입 절차 3분 만에 끝납니다.',
    cashReceived: '450,000원 상당 입금 완료',
    date: '2026-01-12',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-4',
    author: '최*희 (경북 포항시 남구)',
    carrier: 'Skylife',
    planName: '스카이라이프 200M + TV',
    rating: 5,
    title: '월 요금 2만원대 자취생에게 완전 효자 요금제입니다!',
    content: '월 요금이 너무 부담스러워서 스카이라이프 신청했는데 KT 망 써서 인터넷도 엄청 빠르고 사은품도 35만원이나 주셨어요. 알뜰하게 살고 싶다면 추천합니다!',
    cashReceived: '350,000원 당일 입금 완료',
    date: '2025-10-22',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-5',
    author: '정*민 (울산 남구)',
    carrier: 'LGU+',
    planName: 'LGU+ 1G + U+tv VOD',
    rating: 5,
    title: '울산 남구 아파트 신규 개통! 1기가 인터넷 정말 빠릅니다.',
    content: '재택근무 용도로 1기가 인터넷 신청했습니다. 당일 오전에 기사님 방문하셔서 칼같이 설치해주시고, 오후 5시에 사은품 47만원 100% 입금 확인했습니다. 대만족이에요!',
    cashReceived: '470,000원 당일 입금 완료',
    date: '2025-07-15',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-6',
    author: '강*훈 (경남 김해시)',
    carrier: 'SKT',
    planName: 'SKT 100M + B tv Lite',
    rating: 5,
    title: '부모님 댁 인터넷 바꿔드렸는데 현금 사은품 바로 들어왔네요.',
    content: '김해 부모님 댁 약정 끝나서 SKT로 변경해드렸습니다. 요금도 알뜰하고 당일 입금 보장된다 해서 믿고 가입했는데 입금 문자 수신 확인하고 부모님도 너무 기뻐하셨습니다.',
    cashReceived: '420,000원 당일 입금 완료',
    date: '2025-04-09',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-7',
    author: '윤*성 (경북 구미시)',
    carrier: 'KT',
    planName: 'KT 1G + 지니 TV 에센스',
    rating: 5,
    title: '구미 원룸 단지 개통 완료! 깔끔한 상담에 즉시 입금 감동입니다.',
    content: '다른 업체 비교해봤는데 엔에이지네트워크가 제일 솔직하고 당일지급 약속을 지키네요. 1기가 인터넷 속도 측정해보니 대칭형으로 900메가 이상 잘 나와서 대만족입니다.',
    cashReceived: '450,000원 상당 입금 완료',
    date: '2025-01-14',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0a67e0689b9d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-8',
    author: '한*지 (부산 해운대구)',
    carrier: 'Skylife',
    planName: '스카이라이프 100M + TV',
    rating: 5,
    title: '해운대 우동 가입 후기! 가성비 스카이라이프 강추합니다.',
    content: '티비 채널도 많고 인터넷도 끊김 없어요. 사은품 35만원 약속한 시간 그대로 계좌 입금 완료되었습니다. 정직하게 영업하시는 것 같아 믿음이 갑니다!',
    cashReceived: '350,000원 당일 입금 완료',
    date: '2024-10-05',
    verified: true,
    imageUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80'
  }
];

export const initialLeads: ConsultationLead[] = [
  {
    id: 'lead-1',
    name: '홍길동',
    phone: '010-3819-****',
    carrierPreference: 'LGU+',
    planPreference: 'LGU+ 500메가 + U+tv 프리미엄',
    preferredTime: '오후 2시 ~ 4시 사이',
    status: '상담중',
    createdAt: '2026-07-28 14:20',
    memo: '기존 SKT 약정 만료, LGU+ 결합 및 현금 지급 확인 원함'
  },
  {
    id: 'lead-2',
    name: '성춘향',
    phone: '010-9921-****',
    carrierPreference: 'SKT',
    planPreference: 'SKT 500메가 + B tv All',
    preferredTime: '언제나 가능',
    status: '개통완료',
    createdAt: '2026-07-28 10:15',
    memo: '당일 설치 요청 및 사은품 47만원 입금 안내 완료'
  },
  {
    id: 'lead-3',
    name: '이몽룡',
    phone: '010-4412-****',
    carrierPreference: 'KT',
    planPreference: 'KT 100M + 지니 TV 베이직',
    preferredTime: '오전 10시 이전',
    status: '접수완료',
    createdAt: '2026-07-28 18:05',
    memo: '신규 가입 상담 희망'
  }
];

export const initialTickerItems: TickerItem[] = [
  { id: '1', location: '부산 해운대구', name: '김*수님', carrier: 'LGU+', plan: '500M+TV', giftAmount: '47만원', timeAgo: '방금 전' },
  { id: '2', location: '대구 수성구', name: '박*민님', carrier: 'SKT', plan: '500M+TV', giftAmount: '47만원', timeAgo: '3분 전' },
  { id: '3', location: '경남 창원시', name: '이*정님', carrier: 'KT', plan: '500M+TV', giftAmount: '45만원', timeAgo: '7분 전' },
  { id: '4', location: '경북 포항시', name: '최*호님', carrier: 'Skylife', plan: '200M+TV', giftAmount: '35만원', timeAgo: '12분 전' },
  { id: '5', location: '울산 남구', name: '정*아님', carrier: 'SKT', plan: '1G+TV', giftAmount: '47만원', timeAgo: '18분 전' },
  { id: '6', location: '경남 김해시', name: '한*우님', carrier: 'LGU+', plan: '500M+TV', giftAmount: '47만원', timeAgo: '25분 전' },
  { id: '7', location: '경북 구미시', name: '강*훈님', carrier: 'KT', plan: '100M+TV', giftAmount: '38만원', timeAgo: '32분 전' },
  { id: '8', location: '경남 진주시', name: '윤*서님', carrier: 'SKT', plan: '500M+TV', giftAmount: '47만원', timeAgo: '41분 전' }
];

export const initialAppliances: ApplianceItem[] = [
  {
    id: 'health-jungkwanjang',
    category: 'health',
    brand: 'KGC인삼공사 정품',
    name: '정관장 에브리타임 오리지널 10ml 30포 [쇼핑백 동봉]',
    specs: '6년근 100% 프리미엄 홍삼농축액 / 면역력 증진 & 피로 개선 / 전용 쇼핑백 동봉',
    tag: '건강 선물 1위',
    isPopular: true,
    image: jungkwanjangImg
  },
  {
    id: 'health-orthomol',
    category: 'health',
    brand: '동아제약 공식수입 정품',
    name: '동아제약 오쏘몰 이뮨 30일분',
    specs: '독일 프리미엄 멀티비타민 / 비타민A·C·E·K·아이언 종합배합 / 활력 충전',
    tag: '인기 건강기능식품',
    isPopular: true,
    image: orthomolImg
  },
  {
    id: 'health-chimhyang',
    category: 'health',
    brand: '종근당건강 공식정품',
    name: '종근당건강 락토핏 생유산균 골드 2g 50포',
    specs: '대한민국 1등 유산균 / LACTO-5X™ 특허제법 / 온가족 장건강 2g x 50포',
    tag: '유산균 1위',
    isPopular: true,
    image: lactofitImg
  },
  {
    id: 'samsung-tv-65',
    category: 'appliance',
    brand: '삼성전자 정품',
    name: '삼성 65인치 4K 크리스탈 UHD TV',
    specs: '65인치 (163cm) / 4K UHD / 스마트 TV / 슬림 베젤',
    tag: 'BEST 1위 사은품',
    isPopular: false,
    image: samsungTvImg
  },
  {
    id: 'lg-stanbyME',
    category: 'appliance',
    brand: 'LG전자 정품',
    name: 'LG 스탠바이미 (27Art10)',
    specs: '27인치 풀HD / 무선 이동식 스크린 / 터치스크린 / 무빙휠',
    tag: '초인기 대세 가전',
    isPopular: true,
    image: lgStanbyMeImg
  },
  {
    id: 'lg-dryer-9kg',
    category: 'appliance',
    brand: 'LG전자 정품',
    name: 'LG 트롬 인버터 리빙 건조기 9kg',
    specs: '듀얼 인버터 히트펌프 / 위생 살균 / 스마트케어 기능',
    tag: '주부 추천 1위',
    isPopular: false,
    image: lgDryerImg
  },
  {
    id: 'samsung-robot-vacuum',
    category: 'appliance',
    brand: '삼성전자 정품',
    name: '삼성 비스포크 제트 봇 AI 로봇청소기',
    specs: '스마트 자율주행 / 먼지비움 청정스테이션 / 음성인식',
    tag: '프리미엄 신제품',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'nintendo-switch-oled',
    category: 'appliance',
    brand: '한국닌텐도 정품',
    name: '닌텐도 스위치 OLED 스페셜 패키지',
    specs: '7.0인치 OLED 화면 / 휴대용 & TV 연결 겸용 / 인기 타이틀 포함',
    tag: '가족 인기 최고',
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=800&q=80'
  }
];
