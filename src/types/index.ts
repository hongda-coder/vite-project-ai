export type OrderStatus = '待付款' | '待发货' | '已发货' | '已完成' | '已取消'

export interface Medicine {
  id: number
  storeName: string
  name: string
  category: string
  specification: string
  costPrice: number
  salePrice: number
  memberPrice: number
  salesStatus: '在售' | '停售'
  medicineTag: string
  sourceChannel: string
  stock: number
  sales: number
  manufacturer: string
  otc: boolean
}

export interface Order {
  id: string
  userName: string
  medicineName: string
  quantity: number
  amount: number
  status: OrderStatus
  createdAt: string
}

export interface User {
  id: number
  name: string
  phone: string
  level: '普通会员' | '银卡会员' | '金卡会员'
  totalConsumption: number
  registeredAt: string
}

export interface Store {
  id: number
  code: string
  name: string
  region: string
  manager: string
  phone: string
  address: string
  status: '营业中' | '暂停营业'
}

export interface PriceStrategy {
  id: number
  storeId: number
  storeName: string
  medicineId: number
  medicineName: string
  costPrice: number
  salePrice: number
  memberPrice: number
  updatedBy: string
  updatedAt: string
}

export interface DashboardStats {
  todaySales: number
  todayOrders: number
  totalUsers: number
  inventoryWarningCount: number
}

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  password: string
  phone: string
}

export interface LoginResponse {
  user: AuthUser
  token: string
}

export interface AuthUser {
  id: number
  username: string
  phone: string
  role: 'admin' | 'user'
}
