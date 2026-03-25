import { mockUsers } from './data'
import type { AuthUser, LoginRequest, RegisterRequest } from '@/types'

/**
 * 用户登录
 * @param credentials - 登录凭证
 * @returns 登录成功的用户信息
 */
export const login = async (credentials: LoginRequest): Promise<AuthUser> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.username === credentials.username && u.password === credentials.password)
      if (user) {
        // 转换为AuthUser类型
        const authUser: AuthUser = {
          ...user,
          permissions: user.role?.permissions || []
        }
        resolve(authUser)
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 500)
  })
}

/**
 * 用户注册
 * @param userData - 注册数据
 * @returns 注册成功的用户信息
 */
export const register = async (userData: RegisterRequest): Promise<AuthUser> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 检查用户名是否已存在
      if (mockUsers.some(u => u.username === userData.username)) {
        reject(new Error('用户名已存在'))
        return
      }

      // 创建新用户
      const newUser: AuthUser = {
        id: Date.now(),
        username: userData.username,
        password: userData.password,
        phone: userData.phone,
        nickname: userData.nickname || userData.username,
        gender: userData.gender || '未知',
        region: userData.region || '',
        birthday: userData.birthday || '',
        avatar: '',
        roleId: 2, // 默认角色
        role: {
          id: 2,
          name: 'user',
          description: '普通用户',
          permissions: ['dashboard:view', 'products:view']
        },
        permissions: ['dashboard:view', 'products:view'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      mockUsers.push(newUser)
      resolve(newUser)
    }, 500)
  })
}

/**
 * 获取用户信息
 * @param userId - 用户ID
 * @returns 用户信息
 */
export const getUserInfo = async (userId: number): Promise<AuthUser> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === userId)
      if (user) {
        const authUser: AuthUser = {
          ...user,
          permissions: user.role?.permissions || []
        }
        resolve(authUser)
      } else {
        reject(new Error('用户不存在'))
      }
    }, 300)
  })
}