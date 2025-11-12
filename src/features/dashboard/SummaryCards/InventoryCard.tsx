import { AlertCircle, Package } from 'lucide-react';

export function InventoryCard() {
  return (
    <div
      className="rounded-xl p-6 border transition-all duration-200 hover:shadow-lg"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            재고 가치
          </p>
          <p className="mt-2 text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            ₩45.3M
          </p>
          <div className="mt-2 flex items-center">
            <AlertCircle className="w-4 h-4" style={{ color: 'var(--warning)' }} />
            <span className="ml-1 text-sm font-medium" style={{ color: 'var(--warning)' }}>
              재고 부족 3건
            </span>
          </div>
        </div>
        <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(243, 156, 18, 0.1)' }}>
          <Package className="w-6 h-6" style={{ color: 'var(--warning)' }} />
        </div>
      </div>
    </div>
  );
}
