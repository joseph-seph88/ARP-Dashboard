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

// 제품 데이터 타입
export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  stock: number;
  price: number;
  status: '정상' | '재고부족' | '품절';
  lastUpdated: string;
}

// 제품 목록 데이터
export const productsData: Product[] = [
  {
    id: 'PRD-001',
    name: '레이밴 클래식 프레임 RB5154',
    category: '프레임',
    brand: 'Ray-Ban',
    stock: 45,
    price: 189000,
    status: '정상',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-002',
    name: '오클리 스포츠 선글라스 OO9208',
    category: '선글라스',
    brand: 'Oakley',
    stock: 5,
    price: 245000,
    status: '재고부족',
    lastUpdated: '2024-01-14'
  },
  {
    id: 'PRD-003',
    name: '젠틀몬스터 아세테이트 프레임 GM001',
    category: '프레임',
    brand: 'Gentle Monster',
    stock: 32,
    price: 298000,
    status: '정상',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-004',
    name: '편광 렌즈 PL-UV400',
    category: '렌즈',
    brand: 'Essilor',
    stock: 0,
    price: 85000,
    status: '품절',
    lastUpdated: '2024-01-10'
  },
  {
    id: 'PRD-005',
    name: '블루라이트 차단 렌즈 BL-500',
    category: '렌즈',
    brand: 'Zeiss',
    stock: 78,
    price: 120000,
    status: '정상',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-006',
    name: '토르토이즈 프레임 TF3001',
    category: '프레임',
    brand: 'Tom Ford',
    stock: 8,
    price: 425000,
    status: '재고부족',
    lastUpdated: '2024-01-13'
  },
  {
    id: 'PRD-007',
    name: '안경케이스 프리미엄 가죽',
    category: '액세서리',
    brand: 'Generic',
    stock: 156,
    price: 35000,
    status: '정상',
    lastUpdated: '2024-01-15'
  },
  {
    id: 'PRD-008',
    name: '구찌 메탈 프레임 GG0123',
    category: '프레임',
    brand: 'Gucci',
    stock: 23,
    price: 520000,
    status: '정상',
    lastUpdated: '2024-01-14'
  },
];

// 고객 데이터 타입
export interface Customer {
  id: string;
  name: string;
  businessNumber: string;
  contact: string;
  email: string;
  address: string;
  totalOrders: number;
  totalRevenue: number;
  grade: 'VIP' | '우수' | '일반';
  lastOrderDate: string;
  status: '활성' | '휴면';
}

// 고객 목록 데이터
export const customersData: Customer[] = [
  {
    id: 'CUS-001',
    name: '옵티컬하우스 강남점',
    businessNumber: '123-45-67890',
    contact: '02-1234-5678',
    email: 'gangnam@opticalhouse.com',
    address: '서울시 강남구 테헤란로 123',
    totalOrders: 145,
    totalRevenue: 42500000,
    grade: 'VIP',
    lastOrderDate: '2024-01-15',
    status: '활성'
  },
  {
    id: 'CUS-002',
    name: '비전케어 본점',
    businessNumber: '234-56-78901',
    contact: '02-2345-6789',
    email: 'main@visioncare.com',
    address: '서울시 서초구 서초대로 456',
    totalOrders: 98,
    totalRevenue: 28900000,
    grade: '우수',
    lastOrderDate: '2024-01-14',
    status: '활성'
  },
  {
    id: 'CUS-003',
    name: '아이웨어 명동점',
    businessNumber: '345-67-89012',
    contact: '02-3456-7890',
    email: 'myeongdong@eyewear.com',
    address: '서울시 중구 명동길 789',
    totalOrders: 203,
    totalRevenue: 65200000,
    grade: 'VIP',
    lastOrderDate: '2024-01-15',
    status: '활성'
  },
  {
    id: 'CUS-004',
    name: '글래스팩토리',
    businessNumber: '456-78-90123',
    contact: '02-4567-8901',
    email: 'info@glassfactory.com',
    address: '서울시 마포구 홍대입구 321',
    totalOrders: 67,
    totalRevenue: 18400000,
    grade: '일반',
    lastOrderDate: '2024-01-12',
    status: '활성'
  },
  {
    id: 'CUS-005',
    name: '선글라스 스토어 부산점',
    businessNumber: '567-89-01234',
    contact: '051-5678-9012',
    email: 'busan@sunglassstore.com',
    address: '부산시 해운대구 센텀로 654',
    totalOrders: 52,
    totalRevenue: 15600000,
    grade: '일반',
    lastOrderDate: '2024-01-10',
    status: '활성'
  },
  {
    id: 'CUS-006',
    name: '프레임갤러리 대전점',
    businessNumber: '678-90-12345',
    contact: '042-6789-0123',
    email: 'daejeon@framegallery.com',
    address: '대전시 유성구 대학로 987',
    totalOrders: 23,
    totalRevenue: 6800000,
    grade: '일반',
    lastOrderDate: '2023-11-28',
    status: '휴면'
  },
  {
    id: 'CUS-007',
    name: '럭셔리아이웨어 청담점',
    businessNumber: '789-01-23456',
    contact: '02-7890-1234',
    email: 'cheongdam@luxuryeyewear.com',
    address: '서울시 강남구 청담동 555',
    totalOrders: 178,
    totalRevenue: 89200000,
    grade: 'VIP',
    lastOrderDate: '2024-01-15',
    status: '활성'
  },
  {
    id: 'CUS-008',
    name: '안경나라 광주점',
    businessNumber: '890-12-34567',
    contact: '062-8901-2345',
    email: 'gwangju@glassland.com',
    address: '광주시 동구 충장로 246',
    totalOrders: 41,
    totalRevenue: 11200000,
    grade: '일반',
    lastOrderDate: '2024-01-08',
    status: '활성'
  },
];
