'use client';

import { useState } from 'react';
import { User, Mail, Lock } from 'lucide-react';

export function AccountSettings() {
  const [formData, setFormData] = useState({
    name: '홍길동',
    email: 'admin@hyuntaoptics.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 실제로는 API 호출
    console.log('Account settings updated:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* 기본 정보 */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
            기본 정보
          </h4>

          <div>
            <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
              <User className="w-4 h-4" />
              이름
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
              <Mail className="w-4 h-4" />
              이메일
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>

        {/* 비밀번호 변경 */}
        <div className="space-y-4 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
          <h4 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
            비밀번호 변경
          </h4>

          <div>
            <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
              <Lock className="w-4 h-4" />
              현재 비밀번호
            </label>
            <input
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
              <Lock className="w-4 h-4" />
              새 비밀번호
            </label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
              <Lock className="w-4 h-4" />
              새 비밀번호 확인
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>

        {/* 저장 버튼 */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--text-inverse)',
            }}
          >
            변경사항 저장
          </button>
        </div>
      </form>
  );
}
