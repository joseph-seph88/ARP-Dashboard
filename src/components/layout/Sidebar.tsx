'use client';

import { Logo } from '@/components/ui/Logo';
import { Home, Package, Users, Settings } from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
}

export function Sidebar({ sidebarOpen }: SidebarProps) {
  return (
    <aside
      className={`
        ${sidebarOpen ? 'w-64' : 'w-0'}
        bg-white border-r min-h-screen transition-all duration-300 overflow-hidden flex-shrink-0
      `}
    >
      <div className="w-64 p-4">
        <div className="flex items-center gap-3 mb-4">
          <Logo size={50} />
          <h2 className="text-lg font-bold whitespace-nowrap">HYUNTA OPTICS</h2>
        </div>
        <nav className="mt-8">
          <div className="space-y-2">
            <a
              href="/"
              className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded whitespace-nowrap"
            >
              <Home className="w-5 h-5 flex-shrink-0" />
              대시보드
            </a>
            <a
              href="/products"
              className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded whitespace-nowrap"
            >
              <Package className="w-5 h-5 flex-shrink-0" />
              제품 관리
            </a>
            <a
              href="/customers"
              className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded whitespace-nowrap"
            >
              <Users className="w-5 h-5 flex-shrink-0" />
              고객 관리
            </a>
            <a
              href="/settings"
              className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded whitespace-nowrap"
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              설정
            </a>
          </div>
        </nav>
      </div>
    </aside>
  );
}
