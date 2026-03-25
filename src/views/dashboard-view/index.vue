<template>
  <div>
    <h3 class="page-title">数据概览</h3>
    <div v-if="stats" class="grid-4">
      <article class="card">
        <p class="card-label">今日销售额</p>
        <p class="card-value">¥{{ stats.todaySales.toFixed(2) }}</p>
      </article>
      <article class="card">
        <p class="card-label">今日订单数</p>
        <p class="card-value">{{ stats.todayOrders }}</p>
      </article>
      <article class="card">
        <p class="card-label">总会员数</p>
        <p class="card-value">{{ stats.totalUsers }}</p>
      </article>
      <article class="card warning">
        <p class="card-label">库存预警</p>
        <p class="card-value">{{ stats.inventoryWarningCount }}</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getDashboardStats } from '../../mock/api'
import type { DashboardStats } from '../../types'

const stats = ref<DashboardStats | null>(null)

onMounted(async () => {
  stats.value = await getDashboardStats()
})
</script>

<style scoped lang="scss"></style>
