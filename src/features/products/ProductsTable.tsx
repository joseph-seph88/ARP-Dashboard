'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { productsData, Product } from '../dashboard/data/mockData';

export function ProductsTable() {
  const [products] = useState<Product[]>(productsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('전체');

  const categories = ['전체', '프레임', '선글라스', '렌즈', '액세서리'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === '전체' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            제품 목록
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="제품명, 제품번호, 브랜드 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 rounded-lg border text-sm min-w-[200px]"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--background)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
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
                제품번호
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                제품명
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                카테고리
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                브랜드
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                재고
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                가격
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
                최근 업데이트
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {filteredProducts.map((product) => (
              <tr
                key={product.id}
                className="hover:bg-opacity-50 transition-colors cursor-pointer"
                style={{ backgroundColor: 'transparent' }}
              >
                <td
                  className="px-6 py-4 text-sm font-mono"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {product.id}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-primary)' }}>
                  {product.name}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {product.category}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {product.brand}
                </td>
                <td
                  className="px-6 py-4 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {product.stock}개
                </td>
                <td
                  className="px-6 py-4 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ₩{product.price.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      product.status === '정상'
                        ? 'success'
                        : product.status === '재고부족'
                          ? 'warning'
                          : 'default'
                    }
                  >
                    {product.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {product.lastUpdated}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          총 {filteredProducts.length}개 제품
        </p>
      </div>
    </div>
  );
}
