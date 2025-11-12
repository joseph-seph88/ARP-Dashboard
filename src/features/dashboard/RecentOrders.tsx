import { Badge } from '@/components/ui/Badge';
import { recentOrders } from './data/mockData';

export function RecentOrders() {
  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="p-6 border-b" style={{ borderColor: 'var(--border)' }}>
        <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          최근 주문
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead style={{ backgroundColor: 'var(--background)' }}>
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                주문번호
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                고객사
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                금액
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                상태
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {recentOrders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-opacity-50 transition-colors"
                style={{ backgroundColor: 'transparent' }}
              >
                <td
                  className="px-6 py-4 text-sm font-mono"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {order.id}
                </td>
                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {order.customer}
                </td>
                <td
                  className="px-6 py-4 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ₩{(order.amount / 1000).toFixed(0)}K
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      order.status === '완료'
                        ? 'success'
                        : order.status === '배송중'
                          ? 'info'
                          : order.status === '처리중'
                            ? 'warning'
                            : 'default'
                    }
                  >
                    {order.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
