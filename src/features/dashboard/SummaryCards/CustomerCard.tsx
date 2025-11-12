import { ArrowUp, Users } from 'lucide-react';

export function CustomerCard() {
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
            활성 고객사
          </p>
          <p className="mt-2 text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
            142
          </p>
          <div className="mt-2 flex items-center">
            <ArrowUp className="w-4 h-4" style={{ color: 'var(--success)' }} />
            <span className="ml-1 text-sm font-medium" style={{ color: 'var(--success)' }}>
              +5.2%
            </span>
            <span className="ml-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              전월 대비
            </span>
          </div>
        </div>
        <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(52, 152, 219, 0.1)' }}>
          <Users className="w-6 h-6" style={{ color: 'var(--info)' }} />
        </div>
      </div>
    </div>
  );
}
