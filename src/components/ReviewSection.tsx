import React, { useState } from 'react';
import { Star, CheckCircle, Plus, ThumbsUp, MessageSquare, Edit, Trash2, Upload, X } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';
import { CustomerReview, CarrierType } from '../types';

export const ReviewSection: React.FC = () => {
  const { reviews, addReview, updateReview, deleteReview, isAdmin } = useSiteContext();
  const [showForm, setShowForm] = useState(false);

  // New review state
  const [author, setAuthor] = useState('');
  const [carrier, setCarrier] = useState<CarrierType>('LGU+');
  const [planName, setPlanName] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [cashReceived, setCashReceived] = useState('470,000원 입금 완료');
  const [imageUrl, setImageUrl] = useState('');

  // Editing review modal state (for Admin)
  const [editingReview, setEditingReview] = useState<Partial<CustomerReview> | null>(null);

  // Image file upload handler
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isEditMode = false) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert('이미지 파일 크기는 8MB 이하로 업로드해주세요.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          const resultStr = uploadEvent.target.result as string;
          if (isEditMode) {
            setEditingReview((prev) => ({ ...prev, imageUrl: resultStr }));
          } else {
            setImageUrl(resultStr);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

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
      cashReceived: cashReceived || '사은품 정상 지급 완료',
      imageUrl: imageUrl || undefined
    });
    alert('가입 후기가 성공적으로 등록되었습니다!');
    setShowForm(false);
    setAuthor('');
    setTitle('');
    setContent('');
    setImageUrl('');
  };

  const handleUpdateReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview?.id || !editingReview.author || !editingReview.title || !editingReview.content) {
      alert('성함, 제목, 후기 내용을 작성해 주세요.');
      return;
    }
    updateReview(editingReview.id, editingReview);
    alert('후기가 수정되었습니다.');
    setEditingReview(null);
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

            {/* Image Upload for user form */}
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                입금/개통 증명 사진 첨부 (선택)
              </label>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer border border-slate-300 transition-colors">
                  <Upload className="w-3.5 h-3.5 text-amber-600" />
                  <span>사진 파일 선택</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageFileUpload(e, false)}
                    className="hidden"
                  />
                </label>
                <span className="text-xs text-slate-400">또는</span>
                <input
                  type="url"
                  placeholder="이미지 URL (https://...)"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="flex-1 bg-slate-50 border rounded-xl p-2 text-xs text-slate-900"
                />
              </div>
              {imageUrl && (
                <div className="mt-2 border rounded-xl overflow-hidden bg-slate-100 p-1 flex items-center gap-3">
                  <img src={imageUrl} alt="첨부 미리보기" className="w-16 h-12 object-cover rounded-lg" />
                  <span className="text-xs text-slate-600 font-bold flex-1">사진 첨부 완료</span>
                  <button
                    type="button"
                    onClick={() => setImageUrl('')}
                    className="text-xs text-red-500 hover:underline px-2 font-bold"
                  >
                    삭제
                  </button>
                </div>
              )}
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
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between relative group"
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
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{rev.date}</span>
                    {isAdmin && (
                      <div className="flex items-center gap-1 ml-2">
                        <button
                          onClick={() => setEditingReview(rev)}
                          className="px-2 py-0.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] rounded transition-colors"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('이 후기를 삭제하시겠습니까?')) deleteReview(rev.id);
                          }}
                          className="px-2 py-0.5 bg-red-100 hover:bg-red-200 text-red-700 font-bold text-[11px] rounded transition-colors"
                        >
                          삭제
                        </button>
                      </div>
                    )}
                  </div>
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

      {/* Admin Edit Modal */}
      {editingReview && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleUpdateReviewSubmit}
            className="bg-white border-2 border-amber-400 rounded-2xl p-6 max-w-xl w-full space-y-4 shadow-2xl my-8 animate-fade-in"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span>입금 증명 후기 수정 (관리자)</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">성함 / 지역</label>
                <input
                  type="text"
                  value={editingReview.author || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, author: e.target.value })}
                  required
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">통신사</label>
                <select
                  value={editingReview.carrier || 'LGU+'}
                  onChange={(e) => setEditingReview({ ...editingReview, carrier: e.target.value as any })}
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
                <label className="block text-xs font-bold text-slate-700 mb-1">가입 요금제 명</label>
                <input
                  type="text"
                  value={editingReview.planName || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, planName: e.target.value })}
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">수령 사은품 금액</label>
                <input
                  type="text"
                  value={editingReview.cashReceived || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, cashReceived: e.target.value })}
                  className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">별점</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setEditingReview({ ...editingReview, rating: star })}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= (editingReview.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">후기 제목</label>
              <input
                type="text"
                value={editingReview.title || ''}
                onChange={(e) => setEditingReview({ ...editingReview, title: e.target.value })}
                required
                className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">후기 상세 내용</label>
              <textarea
                rows={3}
                value={editingReview.content || ''}
                onChange={(e) => setEditingReview({ ...editingReview, content: e.target.value })}
                required
                className="w-full bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                입금/개통 증명 사진 (파일 선택 또는 이미지 URL)
              </label>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer border border-slate-300 transition-colors">
                  <Upload className="w-3.5 h-3.5 text-amber-600" />
                  <span>사진 파일 선택</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageFileUpload(e, true)}
                    className="hidden"
                  />
                </label>
                <span className="text-xs text-slate-400">또는</span>
                <input
                  type="url"
                  placeholder="이미지 URL"
                  value={editingReview.imageUrl || ''}
                  onChange={(e) => setEditingReview({ ...editingReview, imageUrl: e.target.value })}
                  className="flex-1 bg-slate-50 border rounded-xl p-2 text-xs text-slate-900"
                />
              </div>
              {editingReview.imageUrl && (
                <div className="mt-2 border rounded-xl overflow-hidden bg-slate-50 p-1 flex items-center gap-3">
                  <img src={editingReview.imageUrl} alt="증명 사진 미리보기" className="w-16 h-12 object-cover rounded-lg" />
                  <span className="text-xs text-slate-600 font-bold flex-1">미리보기</span>
                  <button
                    type="button"
                    onClick={() => setEditingReview({ ...editingReview, imageUrl: '' })}
                    className="text-xs text-red-500 hover:underline px-2 font-bold"
                  >
                    삭제
                  </button>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 text-slate-700"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl text-xs font-black bg-amber-400 text-slate-950 shadow-md"
              >
                수정 완료 저장
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
