import type { App, DirectiveBinding } from 'vue'

/**
 * 权限控制指令
 * @param app - Vue 应用实例
 */
export const setupPermissionDirectives = (app: App) => {
  // 权限控制指令
  app.directive('permission', {
    mounted(el: HTMLElement, binding: DirectiveBinding) {
      const { value } = binding
      if (value) {
        const hasPermission = checkPermission(value)
        if (!hasPermission) {
          el.style.display = 'none'
        }
      }
    }
  })

  // 角色控制指令
  app.directive('role', {
    mounted(el: HTMLElement, binding: DirectiveBinding) {
      const { value } = binding
      if (value) {
        const hasRole = checkRole(value)
        if (!hasRole) {
          el.style.display = 'none'
        }
      }
    }
  })
}

/**
 * 检查用户是否拥有指定权限
 * @param permission - 权限标识
 * @returns 是否拥有权限
 */
const checkPermission = (permission: string): boolean => {
  const userPermissions = getUserPermissions()
  return userPermissions.includes(permission)
}

/**
 * 检查用户是否拥有指定角色
 * @param role - 角色名称
 * @returns 是否拥有角色
 */
const checkRole = (role: string): boolean => {
  const userRole = getUserRole()
  return userRole === role
}

/**
 * 获取用户权限列表
 * @returns 权限列表
 */
const getUserPermissions = (): string[] => {
  const user = localStorage.getItem('user')
  if (user) {
    try {
      const userObj = JSON.parse(user)
      return userObj.permissions || []
    } catch {
      return []
    }
  }
  return []
}

/**
 * 获取用户角色
 * @returns 角色名称
 */
const getUserRole = (): string => {
  const user = localStorage.getItem('user')
  if (user) {
    try {
      const userObj = JSON.parse(user)
      return userObj.role?.name || ''
    } catch {
      return ''
    }
  }
  return ''
}