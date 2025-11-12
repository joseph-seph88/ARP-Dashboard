'use client';

import React, { useState } from 'react';
import { LoginCard } from './LoginCard';
import { LoginBackground } from './LoginBackground';
import { Logo } from '@/components/ui/Logo';

export function LoginForm() {
  const [showLoginCard, setShowLoginCard] = useState(false);

  return (
    <div className="h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <LoginBackground />

      <div
        onClick={() => setShowLoginCard(!showLoginCard)}
        className={`
          absolute z-20 cursor-pointer transition-all duration-700 ease-in-out
          ${
            showLoginCard
              ? 'top-6 right-6 scale-[0.4] origin-top-right'
              : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-100'
          }
        `}
      >
        <Logo />
      </div>

      {showLoginCard && (
        <div className="relative z-10 flex items-center justify-center w-full h-full animate-slide-down">
          <div className="max-h-[90vh] overflow-y-auto">
            <LoginCard />
          </div>
        </div>
      )}
    </div>
  );
}
