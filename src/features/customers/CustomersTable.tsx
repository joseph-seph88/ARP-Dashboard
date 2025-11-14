'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { customersData, Customer } from '../dashboard/data/mockData';

export function CustomersTable() {
  const [customers] = useState<Customer[]>(customersData);
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('전체');
  const [statusFilter, setStatusFilter] = useState<string>('전체');

  const grades = ['전체', 'VIP', '우수', '일반'];
  const statuses = ['전체', '활성', '휴면'];

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.contact.includes(searchTerm) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === '전체' || customer.grade === gradeFilter;
    const matchesStatus = statusFilter === '전체' || customer.status === statusFilter;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="p-6 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            고객 목록
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="고객명, 고객번호, 연락처, 이메일 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 rounded-lg border text-sm flex-1 min-w-[200px]"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead style={{ backgroundColor: 'var(--background)' }}>
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                고객번호
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                고객명
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                연락처
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                이메일
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                총 주문수
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                총 구매액
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                등급
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                상태
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                최근 주문일
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {filteredCustomers.map((customer) => (
              <tr
                key={customer.id}
                className="hover:bg-opacity-50 transition-colors cursor-pointer"
                style={{ backgroundColor: 'transparent' }}
              >
                <td
                  className="px-6 py-4 text-sm font-mono"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {customer.id}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {customer.name}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {customer.businessNumber}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {customer.contact}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {customer.email}
                </td>
                <td
                  className="px-6 py-4 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {customer.totalOrders}건
                </td>
                <td
                  className="px-6 py-4 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ₩{(customer.totalRevenue / 1000000).toFixed(1)}M
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      customer.grade === 'VIP'
                        ? 'success'
                        : customer.grade === '우수'
                          ? 'info'
                          : 'default'
                    }
                  >
                    {customer.grade}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={customer.status === '활성' ? 'success' : 'default'}>
                    {customer.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {customer.lastOrderDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          총 {filteredCustomers.length}개 고객
        </p>
      </div>
    </div>
  );
}
