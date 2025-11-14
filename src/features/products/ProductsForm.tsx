'use client';

import React from 'react';
import { ProductStatsCards } from './ProductStatsCards';
import { ProductsTable } from './ProductsTable';

export function ProductsForm() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
          제품 관리
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          제품 재고 및 정보를 관리합니다
        </p>
      </div>

      <ProductStatsCards />

      <ProductsTable />
    </div>
  );
}
