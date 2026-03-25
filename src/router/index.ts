import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import AdminLayout from '../layout/admin-layout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      meta: { title: '登录', requiresAuth: false },
      component: () => import('../views/login-view/index.vue'),
    },
    {
      path: '/register',
      name: 'register',
      meta: { title: '注册', requiresAuth: false },
      component: () => import('../views/register-view/index.vue'),
    },
    {
      path: '/',
      component: AdminLayout,
      redirect: '/dashboard',
      meta: { requiresAuth: true },
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          meta: { title: '数据概览' },
          component: () => import('../views/dashboard-view/index.vue'),
        },
        {
          path: 'medicines',
          name: 'medicines',
          meta: { title: '药品管理' },
          component: () => import('../views/medicine-view/index.vue'),
        },
        {
          path: 'stores',
          name: 'stores',
          meta: { title: '门店管理' },
          component: () => import('../views/store-management-view/index.vue'),
        },
        {
          path: 'pricing-strategy',
          name: 'pricing-strategy',
          meta: { title: '调价策略' },
          component: () => import('../views/pricing-strategy-view/index.vue'),
        },
        {
          path: 'orders',
          name: 'orders',
          meta: { title: '订单管理' },
          component: () => import('../views/order-view/index.vue'),
        },
        {
          path: 'users',
          name: 'users',
          meta: { title: '用户管理' },
          component: () => import('../views/user-view/index.vue'),
        },
        {
          path: 'inventory',
          name: 'inventory',
          meta: { title: '库存预警' },
          component: () => import('../views/inventory-view/index.vue'),
        },
      ],
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  const requiresAuth = to.meta.requiresAuth !== false

  if (requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else if ((to.path === '/login' || to.path === '/register') && userStore.isLoggedIn) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
