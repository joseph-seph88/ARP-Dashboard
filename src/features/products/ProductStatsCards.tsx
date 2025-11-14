'use client';

import { Package, AlertTriangle, TrendingUp, Archive } from 'lucide-react';
import { productsData } from '../dashboard/data/mockData';

export function ProductStatsCards() {
  const totalProducts = productsData.length;
  const lowStockProducts = productsData.filter((p) => p.status === '재고부족').length;
  const outOfStockProducts = productsData.filter((p) => p.status === '품절').length;
  const totalStockValue = productsData.reduce((sum, p) => sum + p.stock * p.price, 0);

  const stats = [
    {
      title: '전체 제품',
      value: totalProducts,
      suffix: '개',
      icon: Package,
      color: 'var(--primary)',
      bgColor: 'rgba(139, 111, 71, 0.1)',
    },
    {
      title: '재고 부족',
      value: lowStockProducts,
      suffix: '개',
      icon: AlertTriangle,
      color: 'var(--warning)',
      bgColor: 'rgba(243, 156, 18, 0.1)',
    },
    {
      title: '품절',
      value: outOfStockProducts,
      suffix: '개',
      icon: Archive,
      color: 'var(--danger)',
      bgColor: 'rgba(231, 76, 60, 0.1)',
    },
    {
      title: '재고 자산',
      value: `₩${(totalStockValue / 1000000).toFixed(1)}M`,
      suffix: '',
      icon: TrendingUp,
      color: 'var(--success)',
      bgColor: 'rgba(39, 174, 96, 0.1)',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="rounded-xl p-6 border transition-all duration-200 hover:shadow-lg"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                {stat.title}
              </p>
              <p className="mt-2 text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {stat.value}
                {stat.suffix && (
                  <span className="text-lg ml-1" style={{ color: 'var(--text-muted)' }}>
                    {stat.suffix}
                  </span>
                )}
              </p>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: stat.bgColor }}>
              <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
