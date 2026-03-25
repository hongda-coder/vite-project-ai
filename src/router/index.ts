import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layout/admin-layout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: AdminLayout,
      redirect: '/dashboard',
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

export default router
