<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <h2>医药商城后台</h2>
      <RouterLink
        v-for="item in menus"
        :key="item.path"
        :to="item.path"
        class="menu-item"
        :class="{ active: route.path === item.path }"
      >
        {{ item.label }}
      </RouterLink>
    </aside>

    <main class="content">
      <header class="header">
        <BreadcrumbNav />
      </header>
      <section class="page">
        <RouterView />
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import BreadcrumbNav from '../components/breadcrumb-nav.vue'

const route = useRoute()

const menus = [
  { label: '数据概览', path: '/dashboard' },
  { label: '药品管理', path: '/medicines' },
  { label: '门店管理', path: '/stores' },
  { label: '调价策略', path: '/pricing-strategy' },
  { label: '订单管理', path: '/orders' },
  { label: '用户管理', path: '/users' },
  { label: '库存预警', path: '/inventory' },
]
</script>

<style scoped lang="scss"></style>
