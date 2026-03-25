import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import AdminLayout from '@/layout/admin-layout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      meta: { title: '登录', requiresAuth: false },
      component: () => import('@/views/login-view/index.vue'),
    },
    {
      path: '/register',
      name: 'register',
      meta: { title: '注册', requiresAuth: false },
      component: () => import('@/views/register-view/index.vue'),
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
          meta: { title: '数据概览', permission: 'dashboard:view' },
          component: () => import('@/views/dashboard-view/index.vue'),
        },
        {
          path: 'products',
          name: 'products',
          meta: { title: '商品管理', permission: 'products:view' },
          // component: () => import('@/views/product-view/index.vue'),
          children: [
            {
              path: 'categories',
              name: 'productCategories',
              meta: { title: '商品目录', permission: 'products:view' },
              component: () => import('@/views/product-view/categories.vue'),
            },
            {
              path: 'library',
              name: 'productLibrary',
              meta: { title: '商品库', permission: 'products:view' },
              component: () => import('@/views/product-view/library.vue'),
            },
            {
              path: 'store-products',
              name: 'storeProducts',
              meta: { title: '网点商品', permission: 'products:view' },
              component: () => import('@/views/product-view/store-products.vue'),
            },
            {
              path: 'promotions',
              name: 'promotions',
              meta: { title: '促销管理', permission: 'promotions:view' },
              component: () => import('@/views/product-view/promotions.vue'),
            },
            {
              path: 'packages',
              name: 'productPackages',
              meta: { title: '套餐商品', permission: 'products:view' },
              component: () => import('@/views/product-view/packages.vue'),
            },
            {
              path: 'pre-sale',
              name: 'preSaleProducts',
              meta: { title: '预售商品', permission: 'products:view' },
              component: () => import('@/views/product-view/pre-sale.vue'),
            },
            {
              path: 'banned',
              name: 'bannedProducts',
              meta: { title: '禁售商品', permission: 'products:view' },
              component: () => import('@/views/product-view/banned.vue'),
            },
            {
              path: 'tags',
              name: 'productTags',
              meta: { title: '商品标签', permission: 'products:view' },
              component: () => import('@/views/product-view/tags.vue'),
            },
          ],
        },
        {
          path: 'stores',
          name: 'stores',
          meta: { title: '门店管理', permission: 'stores:view' },
          component: () => import('@/views/store-management-view/index.vue'),
        },
        {
          path: 'pricing-strategy',
          name: 'pricing-strategy',
          meta: { title: '调价策略', permission: 'pricing:view' },
          component: () => import('@/views/pricing-strategy-view/index.vue'),
        },
        {
          path: 'orders',
          name: 'orders',
          meta: { title: '订单管理', permission: 'orders:view' },
          component: () => import('@/views/order-view/index.vue'),
        },
        {
          path: 'users',
          name: 'users',
          meta: { title: '用户管理', permission: 'users:view' },
          component: () => import('@/views/user-view/index.vue'),
        },
        {
          path: 'inventory',
          name: 'inventory',
          meta: { title: '库存预警', permission: 'inventory:view' },
          component: () => import('@/views/inventory-view/index.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          meta: { title: '个人信息' },
          component: () => import('@/views/profile-view/index.vue'),
        },
        {
          path: 'address',
          name: 'address',
          meta: { title: '地址管理' },
          component: () => import('@/views/address-view/index.vue'),
        },
        {
          path: 'roles',
          name: 'roles',
          meta: { title: '角色管理', permission: 'users:edit' },
          component: () => import('@/views/role-view/index.vue'),
        },
        {
          path: 'permissions',
          name: 'permissions',
          meta: { title: '权限管理', permission: 'users:edit' },
          component: () => import('@/views/permission-view/index.vue'),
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
  } else if (requiresAuth && to.meta.permission) {
    // 检查权限
    if (userStore.hasPermission(to.meta.permission as string)) {
      next()
    } else {
      // 无权限，重定向到首页
      next('/dashboard')
    }
  } else {
    next()
  }
})

export default router
