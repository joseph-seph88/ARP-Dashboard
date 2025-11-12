'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, User, ArrowRight } from 'lucide-react';

export function LoginCard() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    console.log('로그인 시도:', formData);

    setTimeout(() => {
      router.push('/');
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div
      className="w-full max-w-md backdrop-blur-2xl rounded-3xl overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(212, 165, 116, 0.2)',
      }}
    >
      {/* 헤더 */}
      <div
        className="px-10 py-8 text-center"
        style={{
          background:
            'linear-gradient(135deg, rgba(212, 165, 116, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
          borderBottom: '1px solid rgba(212, 165, 116, 0.2)',
        }}
      >
        <h2 className="text-3xl font-bold mb-2" style={{ color: '#1a1a1a' }}>
          HYUNTA OPTICS
        </h2>
        <p className="text-base" style={{ color: '#666' }}>
          관리자 시스템
        </p>
      </div>

      {/* 폼 */}
      <form onSubmit={handleLogin} className="p-10 space-y-6">
        {/* 아이디 */}
        <div>
          <label
            htmlFor="username"
            className="block text-sm font-bold mb-3 flex items-center gap-2"
            style={{ color: '#1a1a1a' }}
          >
            <User className="w-4 h-4" style={{ color: 'rgba(212, 165, 116, 1)' }} />
            아이디
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="아이디를 입력하세요"
            required
            className="w-full px-5 py-4 text-base rounded-xl border-2 focus:outline-none transition-all"
            style={{
              backgroundColor: '#ffffff',
              borderColor: '#e5e5e5',
              color: '#1a1a1a',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgba(212, 165, 116, 1)';
              e.target.style.boxShadow = '0 0 0 4px rgba(212, 165, 116, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e5e5';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* 비밀번호 */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-bold mb-3 flex items-center gap-2"
            style={{ color: '#1a1a1a' }}
          >
            <Lock className="w-4 h-4" style={{ color: 'rgba(212, 165, 116, 1)' }} />
            비밀번호
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="비밀번호를 입력하세요"
              required
              className="w-full px-5 py-4 pr-14 text-base rounded-xl border-2 focus:outline-none transition-all"
              style={{
                backgroundColor: '#ffffff',
                borderColor: '#e5e5e5',
                color: '#1a1a1a',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'rgba(212, 165, 116, 1)';
                e.target.style.boxShadow = '0 0 0 4px rgba(212, 165, 116, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e5e5';
                e.target.style.boxShadow = 'none';
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              style={{ color: '#999' }}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 비밀번호 찾기 */}
        <div className="flex justify-end">
          <a
            href="#"
            className="text-sm font-semibold hover:underline transition-colors"
            style={{ color: 'rgba(212, 165, 116, 1)' }}
          >
            비밀번호를 잊으셨나요?
          </a>
        </div>

        {/* 로그인 버튼 */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 px-6 rounded-xl font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
          style={{
            background:
              'linear-gradient(135deg, rgba(212, 165, 116, 1) 0%, rgba(184, 149, 106, 1) 100%)',
            color: '#ffffff',
            boxShadow: '0 10px 25px rgba(212, 165, 116, 0.4)',
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(212, 165, 116, 0.5)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(212, 165, 116, 0.4)';
          }}
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              로그인 중...
            </>
          ) : (
            <>
              로그인
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* 푸터 */}
      <div
        className="px-10 py-6 text-center text-sm"
        style={{
          backgroundColor: 'rgba(212, 165, 116, 0.05)',
          borderTop: '1px solid rgba(212, 165, 116, 0.1)',
        }}
      >
        <p style={{ color: '#666' }}>
          계정이 없으신가요?{' '}
          <a
            href="#"
            className="font-semibold hover:underline"
            style={{ color: 'rgba(212, 165, 116, 1)' }}
          >
            관리자에게 문의
          </a>
        </p>
      </div>
    </div>
  );
}
