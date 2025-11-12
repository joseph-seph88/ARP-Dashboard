'use client';

import { Menu, LogOut } from 'lucide-react';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  handleLogout: () => void;
}

export function Header({ sidebarOpen, setSidebarOpen, handleLogout }: HeaderProps) {
  return (
    <header className="bg-white border-b px-8 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          {/* 햄버거 버튼 */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded"
          >
            {sidebarOpen ? <Menu className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <h1 className="text-2xl font-bold">대시보드</h1>
        </div>
        <div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            로그아웃
          </button>
        </div>
      </div>
    </header>
  );
}
