import { lowStockItems } from "./data/mockData";

export function LowStockTable() {
    return <div
          className="rounded-xl border overflow-hidden"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="p-6 border-b" style={{ borderColor: 'var(--border)' }}>
            <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              재고 부족 알림
            </h3>
          </div>
          <div className="p-6 space-y-4">
            {lowStockItems.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: 'var(--background)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {item.name}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                      최소 재고: {item.minStock}개
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold" style={{ color: 'var(--danger)' }}>
                      {item.stock}개
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      남음
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${(item.stock / item.minStock) * 100}%`,
                        backgroundColor: 'var(--danger)',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>;
}