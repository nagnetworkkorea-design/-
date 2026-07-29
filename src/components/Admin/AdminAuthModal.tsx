import React, { useState } from 'react';
import { useSiteContext } from '../../context/SiteContext';
import { Lock, X, ShieldAlert, KeyRound } from 'lucide-react';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ isOpen, onClose }) => {
  const { siteConfig, setIsAdmin } = useSiteContext();
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPassword = siteConfig.adminPassword || '1234';

    if (passwordInput.trim() === correctPassword) {
      setIsAdmin(true);
      setErrorMsg('');
      setPasswordInput('');
      onClose();
    } else {
      setErrorMsg('비밀번호가 일치하지 않습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5 text-amber-400 font-black text-lg">
              <div className="p-2 bg-amber-400/10 rounded-xl border border-amber-400/20">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <span>관리자 인증</span>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            {siteConfig.siteName} 사이트 관리자 전용 영역입니다.<br />
            비밀번호를 입력하시면 통합 관리자 대시보드로 이동합니다.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                관리자 비밀번호
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="비밀번호를 입력하세요 (기본: 1234)"
                autoFocus
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-all"
              />
              {errorMsg && (
                <div className="flex items-center gap-1.5 text-red-400 text-xs mt-2 animate-shake">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:bg-slate-800 text-xs font-bold transition-all"
              >
                취소
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition-all shadow-md shadow-amber-400/20"
              >
                관리자 로그인
              </button>
            </div>
          </form>
        </div>
        <div className="bg-slate-950/60 px-6 py-3 border-t border-slate-800/80 text-[11px] text-slate-500 text-center">
          초기 기본 비밀번호: <code className="text-amber-400 font-mono">1234</code> (대시보드 내 변경 가능)
        </div>
      </div>
    </div>
  );
};
