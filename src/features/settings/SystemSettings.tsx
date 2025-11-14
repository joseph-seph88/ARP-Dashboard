'use client';

import { useState } from 'react';
import { Monitor, Globe, Clock } from 'lucide-react';

export function SystemSettings() {
  const [settings, setSettings] = useState({
    theme: 'light',
    language: 'ko',
    timezone: 'Asia/Seoul',
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('System settings updated:', settings);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
            <Monitor className="w-4 h-4" />
            테마
          </label>
          <select
            name="theme"
            value={settings.theme}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--background)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="light">라이트 모드</option>
            <option value="dark">다크 모드</option>
            <option value="auto">시스템 설정 따르기</option>
          </select>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            화면 테마를 선택합니다
          </p>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
            <Globe className="w-4 h-4" />
            언어
          </label>
          <select
            name="language"
            value={settings.language}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--background)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="ko">한국어</option>
            <option value="en">English</option>
            <option value="ja">日本語</option>
          </select>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            시스템 언어를 선택합니다
          </p>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
            <Clock className="w-4 h-4" />
            시간대
          </label>
          <select
            name="timezone"
            value={settings.timezone}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--background)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="Asia/Seoul">서울 (UTC+9)</option>
            <option value="America/New_York">뉴욕 (UTC-5)</option>
            <option value="Europe/London">런던 (UTC+0)</option>
            <option value="Asia/Tokyo">도쿄 (UTC+9)</option>
          </select>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            시간대를 선택합니다
          </p>
        </div>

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
