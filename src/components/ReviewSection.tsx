import React, { useState } from 'react';
import { Star, CheckCircle, Plus, ThumbsUp, MessageSquare } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

export const ReviewSection: React.FC = () => {
  const { reviews, addReview } = useSiteContext();
  const [showForm, setShowForm] = useState(false);

  // New review state
  const [author, setAuthor] = useState('');
  const [carrier, setCarrier] = useState<'SKT' | 'KT' | 'LGU+' | 'Skylife'>('LGU+');
  const [planName, setPlanName] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [cashReceived, setCashReceived] = useState('470,000원 입금 완료');

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !title || !content) {
      alert('성함, 제목, 후기 내용을 작성해 주세요.');
      return;
    }
    addReview({
      author,
      carrier,
      planName: planName || `${carrier} 인터넷+TV`,
      rating,
      title,
      content,
      cashReceived: cashReceived || '사은품 정상 지급 완료'
    });
    alert('가입 후기가 등록되었습니다. 감사합니다!');
    setShowForm(false);
    setAuthor('');
    setTitle('');
    setContent('');
  };

  return (
    <section id="reviews" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase mb-2">
              <Star className="w-3.5 h-3.5 fill-slate-950" />
              <span>실제 개통 고객 가입 후기</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              생생한 100% 당일 입금 증명 후기
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              엔에이지네트워크를 통해 가입하신 고객님들의 약속된 당일 사은품 입금 인증 후기입니다.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-amber-400 font-black px-5 py-3 rounded-xl text-xs sm:text-sm shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>가입 후기 작성하기</span>
          </button>
        </div>

        {/* New Review Modal/Form */}
        {showForm && (
          <form
            onSubmit={handleSubmitReview}
            className="bg-white p-6 rounded-2xl border-2 border-amber-400 shadow-xl space-y-4 max-w-2xl mx-auto animate-fade-in"
          >
            <h3 className="text-lg font-black text-slate-900 border-b pb-2">
              엔에이지네트워크 가입 후기 작성
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">성함 / 지역</label>
                <input
                  type="text"
                  placeholder="예: 김*우 (부산 해운대)"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">가입 통신사</label>
                <select
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value as any)}
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900 font-bold"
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
                <label className="block text-xs font-extrabold text-slate-700 mb-1">가입 요금제 명</label>
                <input
                  type="text"
                  placeholder="예: 500M + TV 프리미엄"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">수령 사은품 금액</label>
                <input
                  type="text"
                  placeholder="예: 470,000원 입금 완료"
                  value={cashReceived}
                  onChange={(e) => setCashReceived(e.target.value)}
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">별점</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">후기 제목</label>
              <input
                type="text"
                placeholder="제목을 입력하세요"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">후기 상세 내용</label>
              <textarea
                rows={3}
                placeholder="상담 과정 및 입금 후기를 솔직하게 남겨주세요."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 text-slate-700"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl text-xs font-black bg-amber-400 text-slate-950"
              >
                후기 등록하기
              </button>
            </div>
          </form>
        )}

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Top Info Header */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-sm">{rev.author}</span>
                    <span className="bg-amber-100 text-amber-800 text-[11px] font-extrabold px-2 py-0.5 rounded-full border border-amber-300/50 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-amber-600" />
                      실개통 인증
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{rev.date}</span>
                </div>

                {/* Stars & Carrier Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                    {rev.carrier} | {rev.planName}
                  </span>
                </div>

                {/* Title & Content */}
                <h3 className="font-extrabold text-base text-slate-900 leading-snug">
                  "{rev.title}"
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                  {rev.content}
                </p>

                {/* Proof Image */}
                {rev.imageUrl && (
                  <div className="mt-3 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
                    <img
                      src={rev.imageUrl}
                      alt={`${rev.author} 당일 입금 및 개통 증명`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-slate-950/85 text-amber-400 text-[11px] font-extrabold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                      100% 당일 입금 증명
                    </div>
                  </div>
                )}
              </div>

              {/* Cash Received Highlight Box */}
              <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3 flex items-center justify-between text-xs font-bold text-slate-900 mt-2">
                <span className="text-slate-600">수령 사은품:</span>
                <span className="text-amber-700 font-extrabold flex items-center gap-1">
                  <ThumbsUp className="w-3.5 h-3.5 text-amber-600" />
                  {rev.cashReceived}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
