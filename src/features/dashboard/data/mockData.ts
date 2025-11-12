// 월별 매출 데이터
export const salesData = [
  { month: '1월', revenue: 4500000, orders: 145 },
  { month: '2월', revenue: 5200000, orders: 168 },
  { month: '3월', revenue: 4800000, orders: 152 },
  { month: '4월', revenue: 6100000, orders: 195 },
  { month: '5월', revenue: 7300000, orders: 234 },
  { month: '6월', revenue: 8200000, orders: 267 },
];

// 카테고리별 판매 데이터
export const categoryData = [
  { name: '프레임', value: 4500, color: '#8B6F47' },
  { name: '선글라스', value: 3200, color: '#B8956A' },
  { name: '렌즈', value: 2800, color: '#D4A574' },
  { name: '액세서리', value: 1500, color: '#E5C9A0' },
];

// 최근 주문 데이터
export const recentOrders = [
  { id: 'ORD-001', customer: '옵티컬하우스 강남점', amount: 1250000, status: '배송중', items: 42 },
  { id: 'ORD-002', customer: '비전케어 본점', amount: 890000, status: '처리중', items: 28 },
  { id: 'ORD-003', customer: '아이웨어 명동점', amount: 2100000, status: '완료', items: 65 },
  { id: 'ORD-004', customer: '글래스팩토리', amount: 650000, status: '대기', items: 18 },
];

// 재고 부족 품목 데이터
export const lowStockItems = [
  { name: '레이밴 클래식 프레임 RB5154', stock: 5, minStock: 20 },
  { name: '토르토이즈 프레임 TF3001', stock: 8, minStock: 15 },
  { name: '편광 렌즈 PL-UV400', stock: 12, minStock: 30 },
];
