import { computed } from 'vue'
import { useUserStore } from '../stores/user'

/**
 * 权限控制组合式函数
 */
export const usePermission = () => {
  const userStore = useUserStore()

  /**
   * 检查用户是否拥有指定权限
   * @param permission - 权限标识
   * @returns 是否拥有权限
   */
  const hasPermission = (permission: string) => {
    return userStore.hasPermission(permission)
  }

  /**
   * 检查用户是否拥有指定角色
   * @param role - 角色名称
   * @returns 是否拥有角色
   */
  const hasRole = (role: string) => {
    return userStore.user?.role?.name === role
  }

  /**
   * 检查用户是否是管理员
   * @returns 是否是管理员
   */
  const isAdmin = computed(() => {
    return userStore.user?.role?.name === 'admin'
  })

  /**
   * 检查用户是否已登录
   * @returns 是否已登录
   */
  const isLoggedIn = computed(() => {
    return !!userStore.user
  })

  return {
    hasPermission,
    hasRole,
    isAdmin,
    isLoggedIn
  }
}