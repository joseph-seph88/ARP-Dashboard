'use client';

import React from 'react';
import { CustomerStatsCards } from './CustomerStatsCards';
import { CustomersTable } from './CustomersTable';

export function CustomersForm() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
          고객 관리
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          고객사 정보 및 거래 내역을 관리합니다
        </p>
      </div>

      <CustomerStatsCards />

      <CustomersTable />
    </div>
  );
}
