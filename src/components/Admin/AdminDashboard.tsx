import React, { useState } from 'react';
import { useSiteContext } from '../../context/SiteContext';
import { Post, InternetPlan, ConsultationLead, CategoryType, CarrierType, SpeedType, ApplianceItem, CustomerReview } from '../../types';
import {
  FileText,
  DollarSign,
  Users,
  Palette,
  Search,
  RotateCcw,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Pin,
  Globe,
  Share2,
  Phone,
  Layout,
  ExternalLink,
  Sparkles,
  Gift,
  Upload,
  Image as ImageIcon,
  Star,
  Save,
  CheckCircle2,
  Download,
  FileUp
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    siteConfig,
    updateSiteConfig,
    posts,
    addPost,
    updatePost,
    deletePost,
    plans,
    addPlan,
    updatePlan,
    deletePlan,
    appliances,
    addAppliance,
    updateAppliance,
    deleteAppliance,
    reviews,
    addReview,
    updateReview,
    deleteReview,
    leads,
    updateLeadStatus,
    deleteLead,
    resetAllData,
    saveAllToServer,
    exportAllDataJSON,
    importAllDataJSON,
    setIsAdmin
  } = useSiteContext();

  const [activeTab, setActiveTab] = useState<'LEADS' | 'REVIEWS' | 'GIFTS' | 'POSTS' | 'PLANS' | 'DESIGN' | 'SEO'>('LEADS');
  const [isSavingServer, setIsSavingServer] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);
  const [staticNotice, setStaticNotice] = useState(false);

  const handleSaveAllToServer = async () => {
    setIsSavingServer(true);
    setSaveSuccessMsg(false);
    setStaticNotice(false);
    const result = await saveAllToServer();
    setIsSavingServer(false);
    if (result.success) {
      setSaveSuccessMsg(true);
      if (result.isStaticHost) {
        setStaticNotice(true);
      }
      setTimeout(() => {
        setSaveSuccessMsg(false);
        setStaticNotice(false);
      }, 7000);
    } else {
      alert('저장 중 오류가 발생했습니다. 브라우저 저장소에는 안전하게 저장되었습니다.');
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        const ok = importAllDataJSON(json);
        if (ok) {
          alert('설정 데이터가 성공적으로 전체 복원되었습니다!');
        } else {
          alert('설정 파일 형식이 올바르지 않습니다.');
        }
      } catch (err) {
        alert('JSON 파일을 읽는 도중 오류가 발생했습니다.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Lead filter
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('ALL');

  // Post Editor Modal / Form State
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  // Plan Editor Modal / Form State
  const [editingPlan, setEditingPlan] = useState<Partial<InternetPlan> | null>(null);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  // Appliance Editor Modal / Form State
  const [editingAppliance, setEditingAppliance] = useState<Partial<ApplianceItem> | null>(null);
  const [isApplianceModalOpen, setIsApplianceModalOpen] = useState(false);

  // Review Editor Modal / Form State
  const [editingReview, setEditingReview] = useState<Partial<CustomerReview> | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Review Image File Upload Handler
  const handleReviewImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert('이미지 파일 크기는 8MB 이하로 업로드해주세요.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setEditingReview(prev => ({
            ...prev,
            imageUrl: uploadEvent.target?.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Review
  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview?.author || !editingReview?.title || !editingReview?.content) {
      alert('성함/지역, 후기 제목, 후기 내용을 입력해주세요.');
      return;
    }

    if (editingReview.id) {
      updateReview(editingReview.id, editingReview);
    } else {
      addReview({
        author: editingReview.author,
        carrier: (editingReview.carrier as CarrierType) || 'LGU+',
        planName: editingReview.planName || '인터넷+TV 프리미엄',
        rating: Number(editingReview.rating) || 5,
        title: editingReview.title,
        content: editingReview.content,
        cashReceived: editingReview.cashReceived || '470,000원 당일 입금 완료',
        imageUrl: editingReview.imageUrl
      });
    }

    setIsReviewModalOpen(false);
    setEditingReview(null);
  };

  // Image File Upload Handler
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert('이미지 파일 크기는 8MB 이하로 업로드해주세요.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setEditingAppliance(prev => ({
            ...prev,
            image: uploadEvent.target?.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Appliance / Gift
  const handleSaveAppliance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAppliance?.name || !editingAppliance?.image) {
      alert('사은품 이름과 이미지(사진)를 등록해주세요.');
      return;
    }

    if (editingAppliance.id) {
      updateAppliance(editingAppliance.id, editingAppliance);
    } else {
      addAppliance({
        category: editingAppliance.category || 'health',
        brand: editingAppliance.brand || '공식정품',
        name: editingAppliance.name,
        specs: editingAppliance.specs || '',
        tag: editingAppliance.tag || '인기사은품',
        isPopular: !!editingAppliance.isPopular,
        image: editingAppliance.image
      });
    }

    setIsApplianceModalOpen(false);
    setEditingAppliance(null);
  };

  // Save Post
  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost?.title || !editingPost?.content) {
      alert('제목과 내용을 입력해주세요.');
      return;
    }

    if (editingPost.id) {
      updatePost(editingPost.id, editingPost);
    } else {
      addPost({
        category: (editingPost.category as CategoryType) || '공지사항',
        title: editingPost.title,
        content: editingPost.content,
        author: editingPost.author || '엔에이지 관리자',
        pinned: !!editingPost.pinned,
        imageUrl: editingPost.imageUrl
      });
    }

    setIsPostModalOpen(false);
    setEditingPost(null);
  };

  // Save Plan
  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan?.name || !editingPlan?.monthlyFee) {
      alert('요금제 이름과 월 요금을 입력해주세요.');
      return;
    }

    if (editingPlan.id) {
      updatePlan(editingPlan.id, editingPlan);
    } else {
      addPlan({
        carrier: (editingPlan.carrier as CarrierType) || 'SKT',
        name: editingPlan.name,
        speed: (editingPlan.speed as SpeedType) || '500M',
        tvChannels: editingPlan.tvChannels || '200개 채널',
        monthlyFee: Number(editingPlan.monthlyFee) || 30000,
        cashGift: Number(editingPlan.cashGift) || 470000,
        giftDetails: editingPlan.giftDetails || '현금 100% 당일 입금',
        features: editingPlan.features || ['Wi-Fi 무상 대여', '모바일 결합 할인'],
        isRecommended: !!editingPlan.isRecommended,
        isPopular: !!editingPlan.isPopular
      });
    }

    setIsPlanModalOpen(false);
    setEditingPlan(null);
  };

  const filteredLeads = leads.filter((l) => {
    if (leadStatusFilter === 'ALL') return true;
    return l.status === leadStatusFilter;
  });

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white flex items-center gap-2">
                <span>{siteConfig.siteName} 통합 관리자 대시보드</span>
                <span className="text-xs bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5 rounded">
                  Admin v1.0
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                게시글 작성, 요금제 변경, 디자인 테마 커스터마이징, 상담 신청 및 SEO 설정을 실시간 관리하세요.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSaveAllToServer}
              disabled={isSavingServer}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 text-slate-950 font-black rounded-xl text-xs transition-all shadow-lg flex items-center gap-1.5 border border-emerald-400"
            >
              <Save className="w-4 h-4" />
              <span>{isSavingServer ? '저장 중...' : '💾 수정한 설정 저장하기'}</span>
            </button>

            <button
              onClick={exportAllDataJSON}
              className="px-3 py-2 bg-sky-900 hover:bg-sky-800 text-sky-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-sky-700"
              title="현재 설정을 파일(.json)로 저장"
            >
              <Download className="w-3.5 h-3.5" />
              <span>📥 백업 파일 다운로드</span>
            </button>

            <label className="px-3 py-2 bg-indigo-900 hover:bg-indigo-800 text-indigo-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-indigo-700 cursor-pointer">
              <FileUp className="w-3.5 h-3.5" />
              <span>📤 백업 파일 복원</span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>

            <button
              onClick={() => {
                if (confirm('모든 변경사항을 지우고 초기 상태로 복원하시겠습니까?')) {
                  resetAllData();
                  alert('초기 데이터로 복원되었습니다.');
                }
              }}
              className="px-3 py-2 bg-slate-800 hover:bg-red-950 hover:text-red-300 text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>초기 데이터 복원</span>
            </button>

            <button
              onClick={() => setIsAdmin(false)}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-black transition-all shadow-md flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>사용자 웹사이트 보기</span>
            </button>
          </div>
        </div>

        {/* Save Success Banner */}
        {saveSuccessMsg && (
          <div className="bg-emerald-950/90 border-2 border-emerald-500 text-emerald-200 p-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-2xl">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <p className="font-extrabold text-sm">모든 수정사항이 성공적으로 저장되었습니다!</p>
              <p className="text-xs text-emerald-300/80 mt-0.5">
                현재 기기 브라우저에 설정이 동기화되었습니다.{staticNotice && ' (네틀리파이 정적 호스팅 환경에서는 파일 단위 배포 또는 [📥 백업 파일 다운로드/복원] 기능을 통해 다른 기기에 이전할 수 있습니다.)'}
              </p>
            </div>
          </div>
        )}

        {/* Dashboard Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
          {[
            { id: 'LEADS', label: `상담 신청 내역 (${leads.length})`, icon: Users },
            { id: 'REVIEWS', label: `⭐ 100% 당일 입금 증명 후기 (${reviews.length})`, icon: Star },
            { id: 'GIFTS', label: `🎁 사은품/가전 사진·목록 관리 (${appliances.length})`, icon: Gift },
            { id: 'POSTS', label: `게시글 작성/관리 (${posts.length})`, icon: FileText },
            { id: 'PLANS', label: `요금제 관리 (${plans.length})`, icon: DollarSign },
            { id: 'DESIGN', label: '디자인 & 커스터마이징', icon: Palette },
            { id: 'SEO', label: 'SEO & 소셜 미디어 도구', icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 rounded-xl font-extrabold text-xs transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CONSULTATION LEADS */}
        {activeTab === 'LEADS' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                <span>실시간 상담 신청 고객 리스트</span>
              </h2>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 font-medium">상태 필터:</span>
                {['ALL', '접수완료', '상담중', '개통완료', '취소됨'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setLeadStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      leadStatusFilter === st
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st === 'ALL' ? '전체' : st}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-x-auto shadow-lg">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase font-extrabold border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">신청일시</th>
                    <th className="p-3.5">고객명</th>
                    <th className="p-3.5">연락처</th>
                    <th className="p-3.5">희망통신사/요금제</th>
                    <th className="p-3.5">희망시간</th>
                    <th className="p-3.5">상태</th>
                    <th className="p-3.5">관리 메모</th>
                    <th className="p-3.5 text-right">작업</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300 font-medium">
                  {filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-slate-500 font-bold">
                        신청 내역이 없습니다.
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="p-3.5 font-mono text-slate-400">{lead.createdAt}</td>
                        <td className="p-3.5 font-bold text-white">{lead.name}</td>
                        <td className="p-3.5 font-bold text-amber-400">{lead.phone}</td>
                        <td className="p-3.5">
                          <span className="bg-slate-800 text-slate-200 px-2 py-0.5 rounded font-bold mr-1">
                            {lead.carrierPreference}
                          </span>
                          {lead.planPreference}
                        </td>
                        <td className="p-3.5 text-slate-400">{lead.preferredTime}</td>
                        <td className="p-3.5">
                          <select
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                            className={`px-2.5 py-1 rounded font-extrabold text-xs border ${
                              lead.status === '개통완료'
                                ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                                : lead.status === '상담중'
                                ? 'bg-amber-950 text-amber-300 border-amber-800'
                                : lead.status === '접수완료'
                                ? 'bg-sky-950 text-sky-300 border-sky-800'
                                : 'bg-red-950 text-red-300 border-red-800'
                            }`}
                          >
                            <option value="접수완료">접수완료</option>
                            <option value="상담중">상담중</option>
                            <option value="개통완료">개통완료</option>
                            <option value="취소됨">취소됨</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-slate-400">
                          <input
                            type="text"
                            defaultValue={lead.memo || ''}
                            onBlur={(e) => updateLeadStatus(lead.id, lead.status, e.target.value)}
                            placeholder="메모 입력 후 클릭 아웃"
                            className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 w-full focus:outline-none focus:border-amber-400"
                          />
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => {
                              if (confirm('이 상담 내역을 삭제하시겠습니까?')) deleteLead(lead.id);
                            }}
                            className="p-1.5 bg-slate-900 hover:bg-red-950 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: REVIEWS MANAGEMENT (생생한 100% 당일 입금 증명 후기) */}
        {activeTab === 'REVIEWS' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800 gap-3">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400" />
                  <span>생생한 100% 당일 입금 증명 후기 관리</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  메인 화면의 입금 증명 후기글과 영수증/증명 사진을 자유롭게 추가, 수정, 삭제하실 수 있습니다.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingReview({
                    author: '',
                    carrier: 'LGU+',
                    planName: '500M + TV 프리미엄',
                    rating: 5,
                    title: '',
                    content: '',
                    cashReceived: '470,000원 당일 입금 완료',
                    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80'
                  });
                  setIsReviewModalOpen(true);
                }}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-black transition-all shadow-md flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>+ 입금 증명 후기 직접 등록</span>
              </button>
            </div>

            {/* Reviews Cards List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-3 relative group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-amber-400 text-sm">{rev.author}</span>
                        <span className="bg-slate-800 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded">
                          {rev.carrier} | {rev.planName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingReview(rev);
                            setIsReviewModalOpen(true);
                          }}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-300 rounded-lg text-xs font-extrabold transition-colors flex items-center gap-1"
                        >
                          <Edit className="w-3 h-3" />
                          <span>수정</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('이 입금 증명 후기를 삭제하시겠습니까?')) deleteReview(rev.id);
                          }}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-red-900 hover:text-white text-slate-400 rounded-lg text-xs font-extrabold transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>삭제</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-slate-400 font-mono text-[11px]">{rev.date}</span>
                    </div>

                    <h3 className="font-extrabold text-white text-sm">"{rev.title}"</h3>
                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{rev.content}</p>

                    <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 flex items-center justify-between text-xs">
                      <span className="text-slate-400">수령 사은품:</span>
                      <span className="text-amber-400 font-extrabold">{rev.cashReceived}</span>
                    </div>

                    {rev.imageUrl && (
                      <div className="mt-2 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 h-36">
                        <img
                          src={rev.imageUrl}
                          alt={rev.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: APPLIANCES & GIFTS MANAGEMENT */}
        {activeTab === 'GIFTS' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800 gap-3">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Gift className="w-4 h-4 text-amber-400" />
                  <span>사은품 & 최신가전 목록 및 사진 관리</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  사진을 내 PC/모바일에서 파일 선택으로 직접 업로드하거나 URL을 넣어 바로 변경할 수 있습니다.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingAppliance({
                    category: 'health',
                    brand: '공식정품',
                    name: '',
                    specs: '',
                    tag: '인기 사은품',
                    isPopular: false,
                    image: ''
                  });
                  setIsApplianceModalOpen(true);
                }}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>새 사은품 등록</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {appliances.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 bg-slate-900 border-b border-slate-800">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80';
                        }}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-slate-950/90 text-amber-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-amber-400/30">
                        {item.brand}
                      </div>
                      {item.isPopular && (
                        <div className="absolute top-2 right-2 bg-amber-400 text-slate-950 text-[11px] font-black px-2 py-0.5 rounded-full">
                          {item.tag}
                        </div>
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="text-[11px] font-extrabold text-amber-400 uppercase">
                        {item.category === 'health' ? '건강기능식품 / 선물세트' : '최신 가전 / 대형TV'}
                      </div>
                      <h3 className="text-sm font-bold text-white line-clamp-1">{item.name}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{item.specs}</p>
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingAppliance(item);
                        setIsApplianceModalOpen(true);
                      }}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>사진 / 내용 수정</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`'${item.name}' 사은품을 삭제하시겠습니까?`)) {
                          deleteAppliance(item.id);
                        }
                      }}
                      className="p-1.5 bg-slate-900 hover:bg-red-950 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: POST MANAGEMENT */}
        {activeTab === 'POSTS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>공지사항 및 꿀팁 게시글 관리</span>
              </h2>
              <button
                onClick={() => {
                  setEditingPost({
                    category: '공지사항',
                    title: '',
                    content: '',
                    author: siteConfig.siteName + ' 관리자',
                    pinned: false
                  });
                  setIsPostModalOpen(true);
                }}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>새 게시글 작성</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-extrabold">
                        {post.category}
                      </span>
                      {post.pinned && (
                        <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded text-[10px] font-black flex items-center gap-1">
                          <Pin className="w-3 h-3 fill-slate-950" /> 상단 고정
                        </span>
                      )}
                      <span className="text-xs text-slate-400 font-mono">{post.date}</span>
                    </div>
                    <h3 className="font-bold text-white text-sm">{post.title}</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setEditingPost(post);
                        setIsPostModalOpen(true);
                      }}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg text-xs font-bold border border-slate-800 flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>수정</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('정말 삭제하시겠습니까?')) deletePost(post.id);
                      }}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-red-950 text-slate-400 hover:text-red-300 rounded-lg text-xs font-bold border border-slate-800 flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>삭제</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PLAN MANAGEMENT */}
        {activeTab === 'PLANS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-amber-400" />
                <span>요금제 및 지원 사은품 관리</span>
              </h2>
              <button
                onClick={() => {
                  setEditingPlan({
                    carrier: 'SKT',
                    name: '',
                    speed: '500M',
                    tvChannels: '200개 채널',
                    monthlyFee: 35000,
                    cashGift: 470000,
                    giftDetails: '전액 현금 47만원 당일 지급',
                    features: ['Wi-Fi 무상 지원', '모바일 결합 가능'],
                    isRecommended: false
                  });
                  setIsPlanModalOpen(true);
                }}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>새 요금제 추가</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div key={plan.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-amber-400 text-slate-950 font-black text-xs">
                      {plan.carrier}
                    </span>
                    <span className="text-xs font-extrabold text-slate-400">{plan.speed}</span>
                  </div>

                  <h3 className="font-bold text-white text-base">{plan.name}</h3>

                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <div className="text-xs text-slate-400">당일 지급 사은품</div>
                    <div className="text-xl font-black text-amber-400">
                      {(plan.cashGift / 10000).toLocaleString()}만원
                    </div>
                  </div>

                  <div className="text-xs text-slate-400">
                    월 요금: <strong className="text-white font-extrabold">{plan.monthlyFee.toLocaleString()}원</strong>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                    <button
                      onClick={() => {
                        setEditingPlan(plan);
                        setIsPlanModalOpen(true);
                      }}
                      className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-bold border border-slate-800 text-center"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('삭제하시겠습니까?')) deletePlan(plan.id);
                      }}
                      className="p-2 bg-slate-900 hover:bg-red-950 text-slate-400 hover:text-red-300 rounded-xl text-xs font-bold border border-slate-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: DESIGN & CUSTOMIZATION */}
        {activeTab === 'DESIGN' && (
          <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
            <h2 className="text-lg font-black text-amber-400 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Palette className="w-5 h-5" />
              <span>웹사이트 타이틀, 슬로건 & 테마 디자인 커스터마이징</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">웹사이트 상호/이름</label>
                <input
                  type="text"
                  value={siteConfig.siteName}
                  onChange={(e) => updateSiteConfig({ siteName: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">포인트 액센트 컬러 (Hex)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={siteConfig.primaryColor}
                    onChange={(e) => updateSiteConfig({ primaryColor: e.target.value })}
                    className="w-12 h-10 bg-slate-900 border border-slate-800 rounded-xl cursor-pointer"
                  />
                  <input
                    type="text"
                    value={siteConfig.primaryColor}
                    onChange={(e) => updateSiteConfig({ primaryColor: e.target.value })}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white font-mono"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-extrabold text-slate-300 mb-1">메인 히어로 타이틀 슬로건</label>
                <textarea
                  rows={2}
                  value={siteConfig.heroBannerTitle}
                  onChange={(e) => updateSiteConfig({ heroBannerTitle: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-extrabold text-slate-300 mb-1">메인 히어로 서브 슬로건</label>
                <input
                  type="text"
                  value={siteConfig.heroBannerSub}
                  onChange={(e) => updateSiteConfig({ heroBannerSub: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">상담 직통 대표전화</label>
                <input
                  type="text"
                  value={siteConfig.phone}
                  onChange={(e) => updateSiteConfig({ phone: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-amber-400 font-extrabold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">운영 시간 안내</label>
                <input
                  type="text"
                  value={siteConfig.operatingHours}
                  onChange={(e) => updateSiteConfig({ operatingHours: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6">
              <h3 className="text-sm font-bold text-slate-200 mb-3">관리자 보안 설정 (비밀번호 관리)</h3>
              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">관리자 대시보드 비밀번호</label>
                <input
                  type="text"
                  value={siteConfig.adminPassword || '1234'}
                  onChange={(e) => updateSiteConfig({ adminPassword: e.target.value })}
                  placeholder="예: 1234"
                  className="w-full max-w-xs bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:border-amber-400 outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  소비자가 대시보드에 무단으로 들어오는 것을 방지하는 관리자 접근 비밀번호입니다. (기본값: 1234)
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6">
              <h3 className="text-sm font-bold text-slate-200 mb-3">연동 설정 (Formspree 폼 연동)</h3>
              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">Formspree 수집 엔드포인트 URL</label>
                <input
                  type="text"
                  value={siteConfig.formspreeUrl || 'https://formspree.io/f/mwvgyddg'}
                  onChange={(e) => updateSiteConfig({ formspreeUrl: e.target.value })}
                  placeholder="https://formspree.io/f/mwvgyddg"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white focus:border-amber-400 outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  고객 상담 신청 시 해당 Formspree 엔드포인트로 고객 데이터(성함, 연락처, 선호통신사, 희망요금제 등)가 전송됩니다.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6">
              <h3 className="text-sm font-bold text-slate-200 mb-3">하단 푸터 사업자 정보 설정</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">상호명</label>
                  <input
                    type="text"
                    value={siteConfig.companyName}
                    onChange={(e) => updateSiteConfig({ companyName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">대표자명</label>
                  <input
                    type="text"
                    value={siteConfig.ceoName}
                    onChange={(e) => updateSiteConfig({ ceoName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">사업자등록번호</label>
                  <input
                    type="text"
                    value={siteConfig.bizRegistrationNo}
                    onChange={(e) => updateSiteConfig({ bizRegistrationNo: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SEO & SOCIAL */}
        {activeTab === 'SEO' && (
          <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
            <h2 className="text-lg font-black text-amber-400 flex items-center gap-2 border-b border-slate-800 pb-3">
              <Globe className="w-5 h-5" />
              <span>검색엔진 최적화 (SEO) 및 소셜 메타 태그 설정</span>
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">
                  SEO 메타 타이틀 (Google/Naver 검색 제목)
                </label>
                <input
                  type="text"
                  value={siteConfig.seoTitle}
                  onChange={(e) => updateSiteConfig({ seoTitle: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">
                  SEO 메타 설명 (Search Description)
                </label>
                <textarea
                  rows={2}
                  value={siteConfig.seoDescription}
                  onChange={(e) => updateSiteConfig({ seoDescription: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-300 mb-1">
                  검색 키워드 (쉼표 분리)
                </label>
                <input
                  type="text"
                  value={siteConfig.seoKeywords}
                  onChange={(e) => updateSiteConfig({ seoKeywords: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              {/* Social Share Preview Card Simulation */}
              <div className="pt-4 border-t border-slate-800">
                <label className="block text-xs font-bold text-slate-400 mb-2">
                  카카오톡/SNS 공유 미리보기 미리보기 Card
                </label>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 max-w-md space-y-2">
                  <div className="aspect-video bg-slate-800 rounded-xl overflow-hidden relative">
                    <img
                      src={siteConfig.ogImage}
                      alt="OG Preview"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-bold text-white text-sm">{siteConfig.seoTitle}</div>
                  <div className="text-xs text-slate-400 line-clamp-2">{siteConfig.seoDescription}</div>
                  <div className="text-[10px] text-amber-400 font-mono">nagnetwork.co.kr</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* POST EDIT MODAL */}
        {isPostModalOpen && editingPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <form
              onSubmit={handleSavePost}
              className="bg-slate-950 border-2 border-amber-400 rounded-2xl p-6 max-w-xl w-full space-y-4 text-white"
            >
              <h3 className="text-lg font-black border-b border-slate-800 pb-2">
                {editingPost.id ? '게시글 수정' : '새 게시글 작성'}
              </h3>

              <div>
                <label className="block text-xs text-slate-400 mb-1">카테고리</label>
                <select
                  value={editingPost.category || '공지사항'}
                  onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value as any })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                >
                  <option value="공지사항">공지사항</option>
                  <option value="인터넷꿀팁">인터넷꿀팁</option>
                  <option value="가입후기">가입후기</option>
                  <option value="이벤트">이벤트</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">제목</label>
                <input
                  type="text"
                  required
                  value={editingPost.title || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">내용</label>
                <textarea
                  rows={6}
                  required
                  value={editingPost.content || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pinCheck"
                  checked={!!editingPost.pinned}
                  onChange={(e) => setEditingPost({ ...editingPost, pinned: e.target.checked })}
                />
                <label htmlFor="pinCheck" className="text-xs text-slate-300">
                  게시판 상단 고정 (주요 공지)
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPostModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 rounded-xl text-xs"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-400 text-slate-950 font-black rounded-xl text-xs"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        )}

        {/* PLAN EDIT MODAL */}
        {isPlanModalOpen && editingPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <form
              onSubmit={handleSavePlan}
              className="bg-slate-950 border-2 border-amber-400 rounded-2xl p-6 max-w-xl w-full space-y-4 text-white"
            >
              <h3 className="text-lg font-black border-b border-slate-800 pb-2">
                {editingPlan.id ? '요금제 수정' : '새 요금제 추가'}
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">통신사</label>
                  <select
                    value={editingPlan.carrier || 'SKT'}
                    onChange={(e) => setEditingPlan({ ...editingPlan, carrier: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  >
                    <option value="SKT">SKT</option>
                    <option value="KT">KT</option>
                    <option value="LGU+">LGU+</option>
                    <option value="Skylife">Skylife</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">속도</label>
                  <select
                    value={editingPlan.speed || '500M'}
                    onChange={(e) => setEditingPlan({ ...editingPlan, speed: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  >
                    <option value="100M">100M</option>
                    <option value="500M">500M</option>
                    <option value="1G">1G</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">요금제 상품명</label>
                <input
                  type="text"
                  required
                  value={editingPlan.name || ''}
                  onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">월 요금 (원)</label>
                  <input
                    type="number"
                    required
                    value={editingPlan.monthlyFee || 0}
                    onChange={(e) => setEditingPlan({ ...editingPlan, monthlyFee: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">지원 사은품 금액 (원)</label>
                  <input
                    type="number"
                    required
                    value={editingPlan.cashGift || 0}
                    onChange={(e) => setEditingPlan({ ...editingPlan, cashGift: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-amber-400 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">사은품 세부 설명</label>
                <input
                  type="text"
                  value={editingPlan.giftDetails || ''}
                  onChange={(e) => setEditingPlan({ ...editingPlan, giftDetails: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="recCheck"
                  checked={!!editingPlan.isRecommended}
                  onChange={(e) => setEditingPlan({ ...editingPlan, isRecommended: e.target.checked })}
                />
                <label htmlFor="recCheck" className="text-xs text-slate-300">
                  추천 요금제로 지정 (배지 표시)
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPlanModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 rounded-xl text-xs"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-400 text-slate-950 font-black rounded-xl text-xs"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        )}
        {/* PLAN EDIT MODAL END */}

        {/* APPLIANCE / GIFT EDIT MODAL */}
        {isApplianceModalOpen && editingAppliance && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
            <form
              onSubmit={handleSaveAppliance}
              className="bg-slate-950 border-2 border-amber-400 rounded-2xl p-6 max-w-lg w-full space-y-4 text-white my-8"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-amber-400 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-amber-400" />
                  <span>{editingAppliance.id ? '사은품 사진 & 정보 수정' : '새 사은품 등록'}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsApplianceModalOpen(false)}
                  className="p-1 hover:bg-slate-800 rounded-lg text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">분류</label>
                  <select
                    value={editingAppliance.category || 'health'}
                    onChange={(e) => setEditingAppliance({ ...editingAppliance, category: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  >
                    <option value="health">건강기능식품 / 선물세트</option>
                    <option value="appliance">최신 가전 / 대형TV / 라이프</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">브랜드/제조사</label>
                  <input
                    type="text"
                    required
                    placeholder="예: KGC인삼공사, 삼성전자, LG전자"
                    value={editingAppliance.brand || ''}
                    onChange={(e) => setEditingAppliance({ ...editingAppliance, brand: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">사은품 상품명</label>
                <input
                  type="text"
                  required
                  placeholder="예: 정관장 에브리타임 30포 [쇼핑백 증정]"
                  value={editingAppliance.name || ''}
                  onChange={(e) => setEditingAppliance({ ...editingAppliance, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">상품 스펙 / 세부 특징 설명</label>
                <textarea
                  rows={2}
                  placeholder="예: 6년근 100% 프리미엄 홍삼농축액 / 면역력 증진 & 피로 개선"
                  value={editingAppliance.specs || ''}
                  onChange={(e) => setEditingAppliance({ ...editingAppliance, specs: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              {/* IMAGE SELECTION BOX */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                <label className="block text-xs font-black text-amber-400 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4" />
                  <span>사은품 사진 설정 (파일 업로드 OR 인터넷 URL)</span>
                </label>

                {/* Preview Box */}
                {editingAppliance.image && (
                  <div className="relative h-40 bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
                    <img
                      src={editingAppliance.image}
                      alt="Preview"
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div className="absolute top-2 right-2 bg-emerald-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full">
                      미리보기 적용중
                    </div>
                  </div>
                )}

                {/* File Upload Button */}
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-bold">
                    방법 1. 내 PC / 스마트폰에서 사진 파일 직접 선택하기
                  </label>
                  <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-amber-400/50 rounded-xl p-2.5 flex items-center justify-center gap-2 text-xs font-extrabold transition-all">
                    <Upload className="w-4 h-4 text-amber-400" />
                    <span>내 컴퓨터/모바일에서 이미지 파일 선택...</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageFileUpload}
                    />
                  </label>
                </div>

                {/* URL Input */}
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-bold">
                    방법 2. 인터넷 이미지 주소(URL) 직접 입력하기
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={editingAppliance.image || ''}
                    onChange={(e) => setEditingAppliance({ ...editingAppliance, image: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white placeholder-slate-600"
                  />
                </div>

                {/* Preset Suggestions */}
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1.5 font-bold">
                    빠른 대표 예시 사진 추천 선택:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: '정관장 홍삼', url: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=800&q=80' },
                      { label: '오쏘몰 비타민', url: 'https://images.unsplash.com/photo-1550572017-edf9833a92b2?auto=format&fit=crop&w=800&q=80' },
                      { label: '유산균', url: 'https://images.unsplash.com/photo-1616671285428-912fdd332f14?auto=format&fit=crop&w=800&q=80' },
                      { label: '삼성 TV', url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80' },
                      { label: 'LG 스탠바이미', url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80' },
                      { label: '건조기', url: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80' },
                      { label: '로봇청소기', url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80' }
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setEditingAppliance({ ...editingAppliance, image: preset.url })}
                        className="px-2 py-1 bg-slate-950 hover:bg-amber-400/20 text-[11px] text-slate-300 border border-slate-800 rounded-lg"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">배지 태그</label>
                  <input
                    type="text"
                    placeholder="예: 건강 선물 1위, BEST 1위"
                    value={editingAppliance.tag || ''}
                    onChange={(e) => setEditingAppliance({ ...editingAppliance, tag: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!editingAppliance.isPopular}
                      onChange={(e) => setEditingAppliance({ ...editingAppliance, isPopular: e.target.checked })}
                      className="rounded bg-slate-900 border-slate-700 text-amber-400 focus:ring-0"
                    />
                    <span className="text-xs text-slate-200 font-extrabold">인기 강추 사은품 지정</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsApplianceModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-300"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs shadow-md"
                >
                  사은품 저장하기
                </button>
              </div>
            </form>
          </div>
        )}

        {/* REVIEW EDITOR MODAL */}
        {isReviewModalOpen && editingReview && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <form
              onSubmit={handleSaveReview}
              className="bg-slate-950 border-2 border-amber-400 rounded-2xl p-6 max-w-xl w-full space-y-4 shadow-2xl my-8 animate-fade-in"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400" />
                  <span>{editingReview.id ? '입금 증명 후기 수정' : '새 입금 증명 후기 직접 등록'}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">성함 / 지역</label>
                  <input
                    type="text"
                    placeholder="예: 김*우 (부산 해운대)"
                    value={editingReview.author || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, author: e.target.value })}
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">통신사</label>
                  <select
                    value={editingReview.carrier || 'LGU+'}
                    onChange={(e) => setEditingReview({ ...editingReview, carrier: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white font-bold"
                  >
                    <option value="SKT">SKT</option>
                    <option value="KT">KT</option>
                    <option value="LGU+">LGU+</option>
                    <option value="Skylife">Skylife</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">가입 요금제 명</label>
                  <input
                    type="text"
                    placeholder="예: 500M + TV 프리미엄"
                    value={editingReview.planName || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, planName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">수령 사은품 / 입금액</label>
                  <input
                    type="text"
                    placeholder="예: 470,000원 당일 입금 완료"
                    value={editingReview.cashReceived || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, cashReceived: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">별점</label>
                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-2 rounded-xl">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setEditingReview({ ...editingReview, rating: star })}
                      className="p-1 focus:outline-none"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= (editingReview.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-amber-400 ml-2">{editingReview.rating || 5}점</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">후기 제목</label>
                <input
                  type="text"
                  placeholder="후기 제목을 입력하세요"
                  value={editingReview.title || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, title: e.target.value })}
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">후기 상세 내용</label>
                <textarea
                  rows={3}
                  placeholder="후기 내용을 입력하세요."
                  value={editingReview.content || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, content: e.target.value })}
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              {/* Image Upload & URL */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  입금/개통 증명 사진 (파일 업로드 또는 이미지 URL)
                </label>
                
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold cursor-pointer border border-slate-700 transition-colors">
                    <Upload className="w-3.5 h-3.5 text-amber-400" />
                    <span>사진 파일 선택</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleReviewImageUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-slate-500">또는</span>
                  <input
                    type="url"
                    placeholder="이미지 URL 입력 (https://...)"
                    value={editingReview.imageUrl || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, imageUrl: e.target.value })}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-2 text-xs text-white"
                  />
                </div>

                {editingReview.imageUrl && (
                  <div className="mt-2 border border-slate-800 rounded-xl overflow-hidden bg-slate-900 p-1 flex items-center gap-3">
                    <img
                      src={editingReview.imageUrl}
                      alt="증명 미리보기"
                      className="w-20 h-14 object-cover rounded-lg"
                    />
                    <div className="flex-1 text-[11px] text-slate-400 truncate">
                      증명 사진 미리보기
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingReview({ ...editingReview, imageUrl: '' })}
                      className="text-xs text-red-400 hover:underline px-2"
                    >
                      삭제
                    </button>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-300"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl text-xs shadow-md"
                >
                  후기 저장하기
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
