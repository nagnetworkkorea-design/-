import React from 'react';
import { Post } from '../types';
import { X, Calendar, Eye, User, Share2, Tag, ArrowLeft } from 'lucide-react';

interface PostDetailModalProps {
  post: Post | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  onClose,
  onOpenConsultation
}) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-amber-400 relative">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md">
              {post.category}
            </span>
            {post.pinned && (
              <span className="bg-slate-900 text-amber-300 text-xs font-bold px-2 py-0.5 rounded">
                필독
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Post Title */}
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 border-y border-slate-100 py-3">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <User className="w-3.5 h-3.5 text-amber-500" />
                {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <span>조회 {post.views}</span>
            </div>
          </div>

          {/* Image if any */}
          {post.imageUrl && (
            <div className="rounded-2xl overflow-hidden max-h-80 border border-slate-200 shadow-sm">
              <img
                src={post.imageUrl}
                alt={post.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80';
                }}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Post Text Body */}
          <div className="text-slate-800 text-sm sm:text-base font-normal leading-relaxed whitespace-pre-wrap space-y-4">
            {post.content}
          </div>

          {/* Bottom Consultation CTA */}
          <div className="bg-slate-950 text-white rounded-2xl p-6 border-2 border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg mt-8">
            <div className="text-center sm:text-left">
              <div className="text-amber-400 font-extrabold text-sm">
                글 내용에 대해 궁금한 점이 있으신가요?
              </div>
              <p className="text-xs text-slate-300">
                엔에이지네트워크 전문 상담원이 친절하게 최저가 요금을 안내해 드립니다.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-5 py-3 rounded-xl text-xs sm:text-sm shrink-0 shadow-md transition-all"
            >
              3초 빠른 상담 신청
            </button>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-between items-center text-xs">
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-slate-600 font-bold hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>목록으로 돌아가기</span>
          </button>
          <span className="text-slate-400 font-medium">엔에이지네트워크 공식 블로그/게시판</span>
        </div>
      </div>
    </div>
  );
};
