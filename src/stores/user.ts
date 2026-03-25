import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AuthUser } from '@/types'

export const useUserStore = defineStore('user', () => {
  const user = ref<AuthUser | null>(null)
  const token = ref<string | null>(null)

  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role?.name === 'admin')

  function hasPermission(permission: string): boolean {
    if (!user.value) return false
    if (user.value.role?.name === 'admin') return true // 管理员拥有所有权限
    return user.value.permissions?.includes(permission) || false
  }

  function setUser(userData: AuthUser | null) {
    user.value = userData
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('user')
    }
  }

  function setToken(tokenValue: string | null) {
    token.value = tokenValue
    if (tokenValue) {
      localStorage.setItem('token', tokenValue)
    } else {
      localStorage.removeItem('token')
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  function initFromStorage() {
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')
    if (storedUser) {
      user.value = JSON.parse(storedUser)
    }
    if (storedToken) {
      token.value = storedToken
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    isAdmin,
    hasPermission,
    setUser,
    setToken,
    logout,
    initFromStorage
  }
})
