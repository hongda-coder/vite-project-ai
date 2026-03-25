export type OrderStatus = '待付款' | '待发货' | '已发货' | '已完成' | '已取消'

export interface Role {
  id: number
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface RolePermission {
  id: number
  roleId: number
  permission: Permission
  createdAt: string
}

export type Permission = 
  | 'dashboard:view'
  | 'products:view'
  | 'products:edit'
  | 'stores:view'
  | 'stores:edit'
  | 'orders:view'
  | 'orders:edit'
  | 'users:view'
  | 'users:edit'
  | 'inventory:view'
  | 'pricing:view'
  | 'pricing:edit'
  | 'promotions:view'
  | 'promotions:edit'

export interface PermissionGroup {
  id: number
  name: string
  description: string
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}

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
  addresses?: UserAddress[]
}

export interface UserAddress {
  id: number
  userId: number
  name: string
  phone: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
  createdAt: string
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
  nickname?: string
  gender?: '男' | '女' | '其他'
  region?: string
  birthday?: string
  avatar?: string
}

export interface LoginResponse {
  user: AuthUser
  token: string
}

export interface AuthUser {
  id: number
  username: string
  phone: string
  roleId: number
  nickname?: string
  gender?: '男' | '女' | '其他'
  region?: string
  birthday?: string
  avatar?: string
  permissions: Permission[]
  role?: Role
}

export interface Product {
  // 基本信息
  id: number
  name: string // 商品名称
  code: string // 商品编码
  categoryId: number // 商品分类ID
  categoryName: string // 商品分类名称
  displayStatus: '展示' | '隐藏' // 展示状态
  specification: string // 规格
  unit: string // 基本单位
  
  // 价格信息
  costPrice: number // 成本价格
  salePrice: number // 销售价格
  memberPrice: number // 会员价格
  
  // 生产信息
  manufacturer: string // 生产厂家
  batchNumber: string // 批号
  productionDate: string // 生产日期 (ISO格式)
  expiryDate: string // 有效期 (ISO格式)
  approvalNumber: string // 批准文号
  
  // 库存信息
  stock: number // 库存
  
  // 其他信息
  sales: number // 销量
  createdAt: string // 创建时间
  updatedAt: string // 更新时间
}

export interface StoreProduct {
  id: number
  storeId: number
  storeName: string
  productId: number
  productName: string
  price: number
  stock: number
  status: '上架' | '下架'
  createdAt: string
  updatedAt: string
  imageUrl?: string // 商品图片
}

export type PromotionType = '满减' | '折扣' | '买赠'

export interface Promotion {
  id: number
  name: string // 促销名称
  type: PromotionType // 促销类型
  description: string // 促销描述
  startDate: string // 开始时间
  endDate: string // 结束时间
  status: '启用' | '停用' // 状态
  rules: PromotionRule[] // 促销规则
  createdAt: string
  updatedAt: string
}

export interface PromotionRule {
  id: number
  promotionId: number
  productIds?: number[] // 适用商品ID
  productCategories?: number[] // 适用商品分类
  minAmount?: number // 满减金额
  discount?: number // 折扣率
  giftProductId?: number // 赠品商品ID
  giftQuantity?: number // 赠品数量
  createdAt: string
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
