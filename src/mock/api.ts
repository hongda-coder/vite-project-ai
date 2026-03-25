import { dashboardStats, medicines, orders, priceStrategies, stores, users, products, storeProducts, promotions, mockUsers, roles, rolePermissions, permissionGroups } from './data'
import type { RegisterRequest, LoginResponse, AuthUser, Role, RolePermission, PermissionGroup } from '@/types'

const wait = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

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
  const staffPermissions = [
    'dashboard:view',
    'products:view',
    'orders:view',
    'inventory:view'
  ]
  const newUser: AuthUser = {
    id: mockUsers.length + 1,
    username: data.username,
    phone: data.phone,
    role: 'staff',
    nickname: data.nickname,
    gender: data.gender,
    region: data.region,
    birthday: data.birthday,
    avatar: data.avatar,
    permissions: staffPermissions
  }
  mockUsers.push(newUser)
}

export async function getProducts() {
  await wait()
  return products
}

export async function getStoreProducts() {
  await wait()
  return storeProducts
}

export async function getPromotions() {
  await wait()
  return promotions
}

export async function getStores() {
  await wait()
  return stores
}

// 角色相关API
export async function getRoles(): Promise<Role[]> {
  await wait()
  return roles
}

export async function createRole(name: string, description: string): Promise<Role> {
  await wait()
  const newRole: Role = {
    id: roles.length + 1,
    name,
    description,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  roles.push(newRole)
  return newRole
}

export async function updateRole(id: number, name: string, description: string): Promise<Role> {
  await wait()
  const roleIndex = roles.findIndex(r => r.id === id)
  if (roleIndex === -1) {
    throw new Error('角色不存在')
  }
  const updatedRole = {
    ...roles[roleIndex],
    name,
    description,
    updatedAt: new Date().toISOString()
  }
  roles[roleIndex] = updatedRole
  return updatedRole
}

export async function deleteRole(id: number): Promise<void> {
  await wait()
  const roleIndex = roles.findIndex(r => r.id === id)
  if (roleIndex === -1) {
    throw new Error('角色不存在')
  }
  // 同时删除相关的权限关系
  const rolePermIndex = rolePermissions.findIndex(rp => rp.roleId === id)
  if (rolePermIndex !== -1) {
    rolePermissions.splice(rolePermIndex, 1)
  }
  roles.splice(roleIndex, 1)
}

export async function getRolePermissions(roleId: number): Promise<RolePermission[]> {
  await wait()
  return rolePermissions.filter(rp => rp.roleId === roleId)
}

export async function updateRolePermissions(roleId: number, permissions: string[]): Promise<void> {
  await wait()
  // 先删除现有权限
  const existingIndices = rolePermissions.reduce((indices, rp, index) => {
    if (rp.roleId === roleId) {
      indices.push(index)
    }
    return indices
  }, [] as number[])
  
  // 从后向前删除，避免索引变化
  for (let i = existingIndices.length - 1; i >= 0; i--) {
    rolePermissions.splice(existingIndices[i], 1)
  }
  
  // 添加新权限
  permissions.forEach(permission => {
    rolePermissions.push({
      roleId,
      permission
    })
  })
}

// 权限组相关API
export async function getPermissionGroups(): Promise<PermissionGroup[]> {
  await wait()
  return permissionGroups
}

export async function createPermissionGroup(name: string, description: string, permissions: string[]): Promise<PermissionGroup> {
  await wait()
  const newGroup: PermissionGroup = {
    id: permissionGroups.length + 1,
    name,
    description,
    permissions,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  permissionGroups.push(newGroup)
  return newGroup
}

export async function updatePermissionGroup(id: number, name: string, description: string, permissions: string[]): Promise<PermissionGroup> {
  await wait()
  const groupIndex = permissionGroups.findIndex(g => g.id === id)
  if (groupIndex === -1) {
    throw new Error('权限组不存在')
  }
  const updatedGroup = {
    ...permissionGroups[groupIndex],
    name,
    description,
    permissions,
    updatedAt: new Date().toISOString()
  }
  permissionGroups[groupIndex] = updatedGroup
  return updatedGroup
}

export async function deletePermissionGroup(id: number): Promise<void> {
  await wait()
  const groupIndex = permissionGroups.findIndex(g => g.id === id)
  if (groupIndex === -1) {
    throw new Error('权限组不存在')
  }
  permissionGroups.splice(groupIndex, 1)
}
