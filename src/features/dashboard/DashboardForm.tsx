'use client';

import React from 'react';
import { DashboardHeader } from './DashboardHeader';
import { RevenueCard } from './SummaryCards/RevenueCard';
import { OrderCard } from './SummaryCards/OrderCard';
import { InventoryCard } from './SummaryCards/InventoryCard';
import { CustomerCard } from './SummaryCards/CustomerCard';
import { SalesChart } from './SalesChart';
import { CategoryChart } from './CategoryChart';
import { RecentOrders } from './RecentOrders';
import { LowStockTable } from './LowStockTable';

export default function DashboardForm() {
  return (
    <div className="space-y-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <RevenueCard />
        <OrderCard />
        <InventoryCard />
        <CustomerCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SalesChart />
        <CategoryChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders />
        <LowStockTable />
      </div>
    </div>
  );
}
