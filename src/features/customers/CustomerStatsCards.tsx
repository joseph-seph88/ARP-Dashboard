'use client';

import { Users, TrendingUp, Award, UserX } from 'lucide-react';
import { customersData } from '../dashboard/data/mockData';

export function CustomerStatsCards() {
  const totalCustomers = customersData.length;
  const activeCustomers = customersData.filter((c) => c.status === '활성').length;
  const dormantCustomers = customersData.filter((c) => c.status === '휴면').length;
  const vipCustomers = customersData.filter((c) => c.grade === 'VIP').length;
  const totalRevenue = customersData.reduce((sum, c) => sum + c.totalRevenue, 0);
  const avgRevenue = totalRevenue / totalCustomers;

  const stats = [
    {
      title: '전체 고객',
      value: totalCustomers,
      suffix: '개사',
      subtitle: `활성 ${activeCustomers}개사`,
      icon: Users,
      color: 'var(--primary)',
      bgColor: 'rgba(139, 111, 71, 0.1)',
    },
    {
      title: 'VIP 고객',
      value: vipCustomers,
      suffix: '개사',
      subtitle: `전체의 ${((vipCustomers / totalCustomers) * 100).toFixed(0)}%`,
      icon: Award,
      color: 'var(--success)',
      bgColor: 'rgba(39, 174, 96, 0.1)',
    },
    {
      title: '평균 구매액',
      value: `₩${(avgRevenue / 1000000).toFixed(1)}M`,
      suffix: '',
      subtitle: '고객당 평균',
      icon: TrendingUp,
      color: 'var(--info)',
      bgColor: 'rgba(52, 152, 219, 0.1)',
    },
    {
      title: '휴면 고객',
      value: dormantCustomers,
      suffix: '개사',
      subtitle: '관리 필요',
      icon: UserX,
      color: 'var(--warning)',
      bgColor: 'rgba(243, 156, 18, 0.1)',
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
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                {stat.subtitle}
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
