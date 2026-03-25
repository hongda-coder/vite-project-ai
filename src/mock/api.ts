import { dashboardStats, medicines, orders, priceStrategies, stores, users } from './data'
import type { RegisterRequest, LoginResponse, AuthUser } from '../types'

const wait = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

const mockUsers: AuthUser[] = [
  { id: 1, username: 'admin', phone: '13800138000', role: 'admin' },
  { id: 2, username: 'user', phone: '13800138001', role: 'user' }
]

export async function getDashboardStats() {
  await wait()
  return dashboardStats
}

export async function getMedicines() {
  await wait()
  return medicines
}

export async function getOrders() {
  await wait()
  return orders
}

export async function getUsers() {
  await wait()
  return users
}

export async function getStores() {
  await wait()
  return stores
}

export async function getPriceStrategies() {
  await wait()
  return priceStrategies
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  await wait()
  const user = mockUsers.find(u => u.username === username)
  if (!user) {
    throw new Error('用户不存在')
  }
  if (password !== '123456') {
    throw new Error('密码错误')
  }
  return {
    user,
    token: `mock-token-${user.id}-${Date.now()}`
  }
}

export async function register(data: RegisterRequest): Promise<void> {
  await wait()
  const existingUser = mockUsers.find(u => u.username === data.username)
  if (existingUser) {
    throw new Error('用户名已存在')
  }
  const existingPhone = mockUsers.find(u => u.phone === data.phone)
  if (existingPhone) {
    throw new Error('手机号已被注册')
  }
  const newUser: AuthUser = {
    id: mockUsers.length + 1,
    username: data.username,
    phone: data.phone,
    role: 'user'
  }
  mockUsers.push(newUser)
}
