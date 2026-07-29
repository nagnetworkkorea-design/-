import React, { useState } from 'react';
import { useSiteContext } from '../context/SiteContext';
import { Post, CategoryType } from '../types';
import { PostDetailModal } from './PostDetailModal';
import { Search, Pin, Calendar, Eye, FileText, ArrowRight, Sparkles } from 'lucide-react';

interface PostListProps {
  onOpenConsultation: () => void;
}

export const PostList: React.FC<PostListProps> = ({ onOpenConsultation }) => {
  const { posts, updatePost } = useSiteContext();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const categories: (CategoryType | 'ALL')[] = ['ALL', '공지사항', '인터넷꿀팁', '가입후기', '이벤트'];

  const filteredPosts = posts.filter((post) => {
    if (selectedCategory !== 'ALL' && post.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        post.title.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenPost = (post: Post) => {
    // Increment view count
    updatePost(post.id, { views: post.views + 1 });
    setSelectedPost({ ...post, views: post.views + 1 });
  };

  return (
    <section id="posts" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>유용한 인터넷 가입 지식창고</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            공지사항 및 인터넷 가입 꿀팁 게시판
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto">
            인터넷 속도 선택 방법부터 통신사 결합 할인 모음집까지 유용한 가이드를 읽어보세요.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-slate-950 font-black shadow-sm'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-white'
                }`}
              >
                {cat === 'ALL' ? '전체글' : cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="검색어 입력 (예: 500메가, 결합)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Post Grid & List */}
        <div className="space-y-3">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border text-slate-500 font-bold text-sm">
              검색 결과와 일치하는 게시글이 없습니다.
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => handleOpenPost(post)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  post.pinned
                    ? 'bg-amber-50/60 border-amber-300 shadow-sm hover:border-amber-400'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-900 text-amber-300 text-[11px] font-black px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    {post.pinned && (
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded flex items-center gap-1">
                        <Pin className="w-3 h-3 fill-slate-950" />
                        주요 필독
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 hover:text-amber-700 transition-colors line-clamp-1">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 font-normal">
                    {post.content}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-400 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 justify-between md:justify-end">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-medium text-slate-600">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {post.views}
                    </span>
                  </div>
                  <div className="text-amber-600 font-extrabold flex items-center gap-0.5 text-xs">
                    <span>자세히보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Post Detail Modal */}
      <PostDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onOpenConsultation={onOpenConsultation}
      />
    </section>
  );
};
