'use client';

import { useState } from 'react';
import { Bell, Mail, MessageSquare } from 'lucide-react';

export function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    emailOrders: true,
    emailStock: true,
    emailCustomers: false,
    pushOrders: true,
    pushStock: true,
    pushCustomers: false,
    smsOrders: false,
    smsStock: false,
  });

  const handleToggle = (key: string) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key as keyof typeof notifications],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Notification settings updated:', notifications);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* 이메일 알림 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            <h4 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              이메일 알림
            </h4>
          </div>

          <div className="space-y-3 ml-7">
            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  주문 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  새로운 주문이 들어올 때 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('emailOrders')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.emailOrders ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.emailOrders ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>

            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  재고 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  재고 부족 시 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('emailStock')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.emailStock ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.emailStock ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>

            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  고객 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  신규 고객 등록 시 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('emailCustomers')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.emailCustomers ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.emailCustomers ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>
          </div>
        </div>

        {/* 푸시 알림 */}
        <div className="space-y-4 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            <h4 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              푸시 알림
            </h4>
          </div>

          <div className="space-y-3 ml-7">
            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  주문 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  브라우저 푸시 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('pushOrders')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.pushOrders ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.pushOrders ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>

            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  재고 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  재고 부족 시 푸시 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('pushStock')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.pushStock ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.pushStock ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>
          </div>
        </div>

        {/* SMS 알림 */}
        <div className="space-y-4 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            <h4 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              SMS 알림
            </h4>
          </div>

          <div className="space-y-3 ml-7">
            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  주문 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  문자 메시지로 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('smsOrders')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.smsOrders ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.smsOrders ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>

            <label className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  재고 알림
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  재고 부족 시 SMS로 알림을 받습니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle('smsStock')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.smsStock ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white border-2 transition-transform ${
                    notifications.smsStock ? 'translate-x-6 border-[var(--primary)]' : 'translate-x-1 border-gray-300'
                  }`}
                />
              </button>
            </label>
          </div>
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
