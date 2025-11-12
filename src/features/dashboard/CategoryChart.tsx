import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { categoryData } from './data/mockData';

export function CategoryChart() {
  return (
    <div
      className="rounded-xl p-6 border"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
        카테고리별 판매
      </h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 space-y-2">
        {categoryData.map((cat) => (
          <div key={cat.name} className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: cat.color }} />
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {cat.name}
              </span>
            </div>
            <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {cat.value.toLocaleString()}개
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
