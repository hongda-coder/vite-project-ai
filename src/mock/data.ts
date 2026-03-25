import type { DashboardStats, Medicine, Order, PriceStrategy, Store, User, Product, StoreProduct, Promotion } from '@/types'

export const medicines: Medicine[] = [
  { id: 1, storeName: '南京鼓楼店', name: '感冒灵颗粒', category: '感冒用药', specification: '10g*9袋', costPrice: 14.2, salePrice: 23.8, memberPrice: 22.0, salesStatus: '在售', medicineTag: '热销', sourceChannel: '总部直采', stock: 88, sales: 1260, manufacturer: '999制药', otc: true },
  { id: 2, storeName: '南京鼓楼店', name: '布洛芬缓释胶囊', category: '解热镇痛', specification: '0.3g*24粒', costPrice: 19.6, salePrice: 29.9, memberPrice: 27.9, salesStatus: '在售', medicineTag: '常备', sourceChannel: '品牌经销', stock: 132, sales: 980, manufacturer: '芬必得', otc: true },
  { id: 3, storeName: '南京江宁店', name: '阿莫西林胶囊', category: '抗生素', specification: '0.25g*24粒', costPrice: 11.8, salePrice: 18.6, memberPrice: 17.5, salesStatus: '在售', medicineTag: '处方', sourceChannel: '总部直采', stock: 46, sales: 760, manufacturer: '哈药集团', otc: false },
  { id: 4, storeName: '苏州园区店', name: '维生素C片', category: '维生素', specification: '100mg*100片', costPrice: 7.0, salePrice: 12.5, memberPrice: 11.8, salesStatus: '在售', medicineTag: '保健', sourceChannel: '地区分销', stock: 210, sales: 1530, manufacturer: '养生堂', otc: true },
  { id: 5, storeName: '南京江宁店', name: '蒙脱石散', category: '肠胃用药', specification: '3g*15袋', costPrice: 24.5, salePrice: 36.0, memberPrice: 33.8, salesStatus: '停售', medicineTag: '促销', sourceChannel: '品牌经销', stock: 24, sales: 540, manufacturer: '思密达', otc: true },
  { id: 6, storeName: '苏州园区店', name: '氯雷他定片', category: '抗过敏', specification: '10mg*12片', costPrice: 13.2, salePrice: 19.8, memberPrice: 18.6, salesStatus: '在售', medicineTag: '季节性', sourceChannel: '总部直采', stock: 72, sales: 690, manufacturer: '开瑞坦', otc: true },
]

export const orders: Order[] = [
  { id: 'DD20260324001', userName: '张三', medicineName: '感冒灵颗粒', quantity: 2, amount: 47.6, status: '已完成', createdAt: '2026-03-24 09:21:30' },
  { id: 'DD20260324002', userName: '李敏', medicineName: '布洛芬缓释胶囊', quantity: 1, amount: 29.9, status: '待发货', createdAt: '2026-03-24 09:40:12' },
  { id: 'DD20260324003', userName: '王磊', medicineName: '维生素C片', quantity: 3, amount: 37.5, status: '已发货', createdAt: '2026-03-24 10:05:46' },
  { id: 'DD20260324004', userName: '陈静', medicineName: '蒙脱石散', quantity: 1, amount: 36.0, status: '待付款', createdAt: '2026-03-24 10:33:17' },
  { id: 'DD20260324005', userName: '赵云', medicineName: '阿莫西林胶囊', quantity: 2, amount: 37.2, status: '已取消', createdAt: '2026-03-24 11:16:09' },
]

export const users: User[] = [
  {
    id: 1,
    name: '张三',
    phone: '13800001111',
    level: '金卡会员',
    totalConsumption: 3568.4,
    registeredAt: '2025-06-12',
    addresses: [
      {
        id: 1,
        userId: 1,
        name: '张三',
        phone: '13800001111',
        province: '江苏省',
        city: '南京市',
        district: '鼓楼区',
        detail: '中山北路88号1单元301室',
        isDefault: true,
        createdAt: '2025-06-12'
      },
      {
        id: 2,
        userId: 1,
        name: '张三',
        phone: '13800001111',
        province: '江苏省',
        city: '苏州市',
        district: '工业园区',
        detail: '星湖街19号',
        isDefault: false,
        createdAt: '2025-08-20'
      }
    ]
  },
  {
    id: 2,
    name: '李敏',
    phone: '13900002222',
    level: '银卡会员',
    totalConsumption: 1420.0,
    registeredAt: '2025-09-20',
    addresses: [
      {
        id: 3,
        userId: 2,
        name: '李敏',
        phone: '13900002222',
        province: '江苏省',
        city: '南京市',
        district: '江宁区',
        detail: '天元东路66号',
        isDefault: true,
        createdAt: '2025-09-20'
      }
    ]
  },
  {
    id: 3,
    name: '王磊',
    phone: '13700003333',
    level: '普通会员',
    totalConsumption: 426.8,
    registeredAt: '2026-01-08',
    addresses: []
  },
  {
    id: 4,
    name: '陈静',
    phone: '13600004444',
    level: '普通会员',
    totalConsumption: 278.5,
    registeredAt: '2026-02-19',
    addresses: []
  },
  {
    id: 5,
    name: '赵云',
    phone: '13500005555',
    level: '银卡会员',
    totalConsumption: 1896.2,
    registeredAt: '2025-11-03',
    addresses: [
      {
        id: 4,
        userId: 5,
        name: '赵云',
        phone: '13500005555',
        province: '江苏省',
        city: '南京市',
        district: '秦淮区',
        detail: '夫子庙街道123号',
        isDefault: true,
        createdAt: '2025-11-03'
      },
      {
        id: 5,
        userId: 5,
        name: '赵云',
        phone: '13500005555',
        province: '江苏省',
        city: '无锡市',
        district: '梁溪区',
        detail: '中山路99号',
        isDefault: false,
        createdAt: '2026-01-15'
      }
    ]
  },
]

// 权限定义
const adminPermissions = [
  'dashboard:view',
  'products:view',
  'products:edit',
  'stores:view',
  'stores:edit',
  'orders:view',
  'orders:edit',
  'users:view',
  'users:edit',
  'inventory:view',
  'pricing:view',
  'pricing:edit',
  'promotions:view',
  'promotions:edit'
]

const managerPermissions = [
  'dashboard:view',
  'products:view',
  'products:edit',
  'stores:view',
  'orders:view',
  'orders:edit',
  'inventory:view',
  'promotions:view',
  'promotions:edit'
]

const staffPermissions = [
  'dashboard:view',
  'products:view',
  'orders:view',
  'inventory:view'
]

export const mockUsers = [
  {
    id: 1,
    username: 'admin',
    phone: '13800138001',
    role: 'admin',
    nickname: '管理员',
    gender: '男',
    region: '北京市',
    birthday: '1990-01-01',
    avatar: 'https://via.placeholder.com/100x100?text=Admin',
    permissions: adminPermissions
  },
  {
    id: 2,
    username: 'manager',
    phone: '13900139002',
    role: 'manager',
    nickname: '经理',
    gender: '女',
    region: '上海市',
    birthday: '1992-02-01',
    avatar: 'https://via.placeholder.com/100x100?text=Manager',
    permissions: managerPermissions
  },
  {
    id: 3,
    username: 'staff',
    phone: '13700137003',
    role: 'staff',
    nickname: '员工',
    gender: '男',
    region: '广州市',
    birthday: '1995-03-01',
    avatar: 'https://via.placeholder.com/100x100?text=Staff',
    permissions: staffPermissions
  }
]

export const stores: Store[] = [
  { id: 1, code: 'NJ001', name: '南京鼓楼店', region: '南京', manager: '刘洋', phone: '13918880001', address: '鼓楼区中山北路88号', status: '营业中' },
  { id: 2, code: 'NJ002', name: '南京江宁店', region: '南京', manager: '王雪', phone: '13918880002', address: '江宁区天元东路66号', status: '营业中' },
  { id: 3, code: 'SZ001', name: '苏州园区店', region: '苏州', manager: '陈诚', phone: '13918880003', address: '工业园区星湖街19号', status: '暂停营业' },
]

export const priceStrategies: PriceStrategy[] = [
  { id: 1, storeId: 1, storeName: '南京鼓楼店', medicineId: 1, medicineName: '感冒灵颗粒', costPrice: 14.2, salePrice: 23.8, memberPrice: 22.0, updatedBy: '系统管理员', updatedAt: '2026-03-24 10:20:00' },
  { id: 2, storeId: 1, storeName: '南京鼓楼店', medicineId: 2, medicineName: '布洛芬缓释胶囊', costPrice: 19.6, salePrice: 29.9, memberPrice: 27.9, updatedBy: '系统管理员', updatedAt: '2026-03-24 10:22:00' },
  { id: 3, storeId: 2, storeName: '南京江宁店', medicineId: 1, medicineName: '感冒灵颗粒', costPrice: 14.0, salePrice: 24.5, memberPrice: 22.8, updatedBy: '价格专员', updatedAt: '2026-03-24 10:30:00' },
  { id: 4, storeId: 3, storeName: '苏州园区店', medicineId: 4, medicineName: '维生素C片', costPrice: 7.0, salePrice: 12.9, memberPrice: 11.9, updatedBy: '价格专员', updatedAt: '2026-03-24 11:00:00' },
]

export const dashboardStats: DashboardStats = {
  todaySales: 12568.9,
  todayOrders: 186,
  totalUsers: 5230,
  inventoryWarningCount: medicines.filter((m) => m.stock < 50).length,
}

export const products: Product[] = [
  {
    id: 1,
    name: '感冒灵颗粒',
    code: 'GM001',
    categoryId: 2,
    categoryName: '感冒用药',
    displayStatus: '展示',
    specification: '10g*9袋',
    unit: '盒',
    costPrice: 14.2,
    salePrice: 23.8,
    memberPrice: 22.0,
    manufacturer: '999制药',
    batchNumber: '20260101',
    productionDate: '2026-01-01',
    expiryDate: '2029-01-01',
    approvalNumber: '国药准字Z11020480',
    stock: 88,
    sales: 1260,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z'
  },
  {
    id: 2,
    name: '布洛芬缓释胶囊',
    code: 'BLF001',
    categoryId: 3,
    categoryName: '解热镇痛',
    displayStatus: '展示',
    specification: '0.3g*24粒',
    unit: '盒',
    costPrice: 19.6,
    salePrice: 29.9,
    memberPrice: 27.9,
    manufacturer: '芬必得',
    batchNumber: '20260102',
    productionDate: '2026-01-02',
    expiryDate: '2029-01-02',
    approvalNumber: '国药准字H10900089',
    stock: 132,
    sales: 980,
    createdAt: '2026-01-02T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z'
  },
  {
    id: 3,
    name: '阿莫西林胶囊',
    code: 'AMLX001',
    categoryId: 4,
    categoryName: '抗生素',
    displayStatus: '展示',
    specification: '0.25g*24粒',
    unit: '盒',
    costPrice: 11.8,
    salePrice: 18.6,
    memberPrice: 17.5,
    manufacturer: '哈药集团',
    batchNumber: '20260103',
    productionDate: '2026-01-03',
    expiryDate: '2029-01-03',
    approvalNumber: '国药准字H23023281',
    stock: 46,
    sales: 760,
    createdAt: '2026-01-03T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z'
  },
  {
    id: 4,
    name: '维生素C片',
    code: 'VC001',
    categoryId: 5,
    categoryName: '维生素',
    displayStatus: '展示',
    specification: '100mg*100片',
    unit: '瓶',
    costPrice: 7.0,
    salePrice: 12.5,
    memberPrice: 11.8,
    manufacturer: '养生堂',
    batchNumber: '20260104',
    productionDate: '2026-01-04',
    expiryDate: '2029-01-04',
    approvalNumber: '国药准字H33020534',
    stock: 210,
    sales: 1530,
    createdAt: '2026-01-04T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z'
  },
  {
    id: 5,
    name: '蒙脱石散',
    code: 'MTS001',
    categoryId: 6,
    categoryName: '肠胃用药',
    displayStatus: '隐藏',
    specification: '3g*15袋',
    unit: '盒',
    costPrice: 24.5,
    salePrice: 36.0,
    memberPrice: 33.8,
    manufacturer: '思密达',
    batchNumber: '20260105',
    productionDate: '2026-01-05',
    expiryDate: '2029-01-05',
    approvalNumber: '国药准字H20000690',
    stock: 24,
    sales: 540,
    createdAt: '2026-01-05T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z'
  },
  {
    id: 6,
    name: '氯雷他定片',
    code: 'LTDD001',
    categoryId: 7,
    categoryName: '抗过敏',
    displayStatus: '展示',
    specification: '10mg*12片',
    unit: '盒',
    costPrice: 13.2,
    salePrice: 19.8,
    memberPrice: 18.6,
    manufacturer: '开瑞坦',
    batchNumber: '20260106',
    productionDate: '2026-01-06',
    expiryDate: '2029-01-06',
    approvalNumber: '国药准字H10970410',
    stock: 72,
    sales: 690,
    createdAt: '2026-01-06T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z'
  }
]

export const storeProducts: StoreProduct[] = [
  {
    id: 1,
    storeId: 1,
    storeName: '南京鼓楼店',
    productId: 1,
    productName: '感冒灵颗粒',
    price: 23.8,
    stock: 88,
    status: '上架',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    imageUrl: 'https://via.placeholder.com/100x100?text=感冒灵'
  },
  {
    id: 2,
    storeId: 1,
    storeName: '南京鼓楼店',
    productId: 2,
    productName: '布洛芬缓释胶囊',
    price: 29.9,
    stock: 132,
    status: '上架',
    createdAt: '2026-01-02T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    imageUrl: 'https://via.placeholder.com/100x100?text=布洛芬'
  },
  {
    id: 3,
    storeId: 2,
    storeName: '南京江宁店',
    productId: 3,
    productName: '阿莫西林胶囊',
    price: 18.6,
    stock: 46,
    status: '下架',
    createdAt: '2026-01-03T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    imageUrl: 'https://via.placeholder.com/100x100?text=阿莫西林'
  },
  {
    id: 4,
    storeId: 3,
    storeName: '苏州园区店',
    productId: 4,
    productName: '维生素C片',
    price: 12.5,
    stock: 210,
    status: '上架',
    createdAt: '2026-01-04T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    imageUrl: 'https://via.placeholder.com/100x100?text=维生素C'
  },
  {
    id: 5,
    storeId: 2,
    storeName: '南京江宁店',
    productId: 5,
    productName: '蒙脱石散',
    price: 36.0,
    stock: 24,
    status: '上架',
    createdAt: '2026-01-05T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    imageUrl: 'https://via.placeholder.com/100x100?text=蒙脱石散'
  },
  {
    id: 6,
    storeId: 3,
    storeName: '苏州园区店',
    productId: 6,
    productName: '氯雷他定片',
    price: 19.8,
    stock: 72,
    status: '上架',
    createdAt: '2026-01-06T00:00:00Z',
    updatedAt: '2026-03-24T00:00:00Z',
    imageUrl: 'https://via.placeholder.com/100x100?text=氯雷他定'
  }
]

export const promotions: Promotion[] = [
  {
    id: 1,
    name: '春季促销活动',
    type: '满减',
    description: '满100减20，满200减50',
    startDate: '2026-03-01T00:00:00Z',
    endDate: '2026-03-31T23:59:59Z',
    status: '启用',
    rules: [
      {
        id: 1,
        promotionId: 1,
        minAmount: 100,
        discount: 0.8,
        createdAt: '2026-02-28T00:00:00Z'
      },
      {
        id: 2,
        promotionId: 1,
        minAmount: 200,
        discount: 0.75,
        createdAt: '2026-02-28T00:00:00Z'
      }
    ],
    createdAt: '2026-02-28T00:00:00Z',
    updatedAt: '2026-02-28T00:00:00Z'
  },
  {
    id: 2,
    name: '会员专享折扣',
    type: '折扣',
    description: '会员享受8折优惠',
    startDate: '2026-03-01T00:00:00Z',
    endDate: '2026-03-31T23:59:59Z',
    status: '启用',
    rules: [
      {
        id: 3,
        promotionId: 2,
        productCategories: [2, 3, 4],
        discount: 0.8,
        createdAt: '2026-02-28T00:00:00Z'
      }
    ],
    createdAt: '2026-02-28T00:00:00Z',
    updatedAt: '2026-02-28T00:00:00Z'
  },
  {
    id: 3,
    name: '买一送一活动',
    type: '买赠',
    description: '购买指定商品送赠品',
    startDate: '2026-03-01T00:00:00Z',
    endDate: '2026-03-31T23:59:59Z',
    status: '停用',
    rules: [
      {
        id: 4,
        promotionId: 3,
        productIds: [1, 2],
        giftProductId: 4,
        giftQuantity: 1,
        createdAt: '2026-02-28T00:00:00Z'
      }
    ],
    createdAt: '2026-02-28T00:00:00Z',
    updatedAt: '2026-03-15T00:00:00Z'
  }
]

// 角色数据
export const roles = [
  {
    id: 1,
    name: 'admin',
    description: '系统管理员',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'manager',
    description: '门店经理',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 3,
    name: 'staff',
    description: '普通员工',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z'
  }
]

// 角色权限关系
export const rolePermissions = [
  // 管理员权限
  { roleId: 1, permission: 'dashboard:view' },
  { roleId: 1, permission: 'products:view' },
  { roleId: 1, permission: 'products:edit' },
  { roleId: 1, permission: 'stores:view' },
  { roleId: 1, permission: 'stores:edit' },
  { roleId: 1, permission: 'orders:view' },
  { roleId: 1, permission: 'orders:edit' },
  { roleId: 1, permission: 'users:view' },
  { roleId: 1, permission: 'users:edit' },
  { roleId: 1, permission: 'inventory:view' },
  { roleId: 1, permission: 'pricing:view' },
  { roleId: 1, permission: 'pricing:edit' },
  { roleId: 1, permission: 'promotions:view' },
  { roleId: 1, permission: 'promotions:edit' },
  
  // 经理权限
  { roleId: 2, permission: 'dashboard:view' },
  { roleId: 2, permission: 'products:view' },
  { roleId: 2, permission: 'products:edit' },
  { roleId: 2, permission: 'stores:view' },
  { roleId: 2, permission: 'orders:view' },
  { roleId: 2, permission: 'orders:edit' },
  { roleId: 2, permission: 'inventory:view' },
  { roleId: 2, permission: 'promotions:view' },
  { roleId: 2, permission: 'promotions:edit' },
  
  // 员工权限
  { roleId: 3, permission: 'dashboard:view' },
  { roleId: 3, permission: 'products:view' },
  { roleId: 3, permission: 'orders:view' },
  { roleId: 3, permission: 'inventory:view' }
]

// 权限组数据
export const permissionGroups = [
  {
    id: 1,
    name: '系统管理',
    description: '系统管理相关权限',
    permissions: ['users:view', 'users:edit'],
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: '商品管理',
    description: '商品管理相关权限',
    permissions: ['products:view', 'products:edit'],
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 3,
    name: '订单管理',
    description: '订单管理相关权限',
    permissions: ['orders:view', 'orders:edit'],
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z'
  }
]
