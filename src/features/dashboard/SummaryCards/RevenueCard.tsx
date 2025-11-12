import { ArrowUp, DollarSign } from 'lucide-react';

export function RevenueCard() {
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
            이번 달 매출
          </p>
          <p className="mt-2 text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            ₩8.2M
          </p>
          <div className="mt-2 flex items-center">
            <ArrowUp className="w-4 h-4" style={{ color: 'var(--success)' }} />
            <span className="ml-1 text-sm font-medium" style={{ color: 'var(--success)' }}>
              +12.5%
            </span>
            <span className="ml-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              전월 대비
            </span>
          </div>
        </div>
        <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(139, 111, 71, 0.1)' }}>
          <DollarSign className="w-6 h-6" style={{ color: 'var(--primary)' }} />
        </div>
      </div>
    </div>
  );
}
