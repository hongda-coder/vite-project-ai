import type { DashboardStats, Medicine, Order, PriceStrategy, Store, User } from '../types'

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
  { id: 1, name: '张三', phone: '13800001111', level: '金卡会员', totalConsumption: 3568.4, registeredAt: '2025-06-12' },
  { id: 2, name: '李敏', phone: '13900002222', level: '银卡会员', totalConsumption: 1420.0, registeredAt: '2025-09-20' },
  { id: 3, name: '王磊', phone: '13700003333', level: '普通会员', totalConsumption: 426.8, registeredAt: '2026-01-08' },
  { id: 4, name: '陈静', phone: '13600004444', level: '普通会员', totalConsumption: 278.5, registeredAt: '2026-02-19' },
  { id: 5, name: '赵云', phone: '13500005555', level: '银卡会员', totalConsumption: 1896.2, registeredAt: '2025-11-03' },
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
