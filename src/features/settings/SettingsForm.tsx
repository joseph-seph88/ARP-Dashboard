'use client';

import React, { useState } from 'react';
import { ChevronDown, User, Monitor, Bell, Lock } from 'lucide-react';
import { AccountSettings } from './AccountSettings';
import { SystemSettings } from './SystemSettings';
import { NotificationSettings } from './NotificationSettings';

type Section = 'account' | 'system' | 'notification' | null;

export function SettingsForm() {
  const [openSection, setOpenSection] = useState<Section>(null);

  const toggleSection = (section: Section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = [
    {
      id: 'account' as Section,
      icon: User,
      title: '계정 설정',
      description: '계정 정보 및 비밀번호 관리',
      component: AccountSettings,
    },
    {
      id: 'system' as Section,
      icon: Monitor,
      title: '시스템 설정',
      description: '테마, 언어, 시간대 설정',
      component: SystemSettings,
    },
    {
      id: 'notification' as Section,
      icon: Bell,
      title: '알림 설정',
      description: '이메일, 푸시, SMS 알림 설정',
      component: NotificationSettings,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
          설정
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          시스템 및 계정 설정을 관리합니다
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => {
          const Icon = section.icon;
          const Component = section.component;
          const isOpen = openSection === section.id;

          return (
            <div
              key={section.id}
              className="rounded-xl border overflow-hidden transition-all"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-opacity-50 transition-colors"
                style={{ backgroundColor: isOpen ? 'var(--background)' : 'transparent' }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: 'rgba(139, 111, 71, 0.1)' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {section.title}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                      {section.description}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  style={{ color: 'var(--text-muted)' }}
                />
              </button>

              {isOpen && (
                <div className="border-t" style={{ borderColor: 'var(--border)' }}>
                  <Component />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
