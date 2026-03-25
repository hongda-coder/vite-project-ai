<template>
  <div>
    <div class="page-head">
      <h3 class="page-title">订单管理</h3>
      <el-radio-group v-model="status" size="small">
        <el-radio-button v-for="item in statusList" :key="item" :label="item">{{ item }}</el-radio-button>
      </el-radio-group>
    </div>

    <el-table :data="filteredList" stripe style="width: 100%">
      <el-table-column prop="id" label="订单号" min-width="180" />
      <el-table-column prop="userName" label="用户" min-width="100" />
      <el-table-column prop="medicineName" label="药品" min-width="140" />
      <el-table-column prop="quantity" label="数量" min-width="80" />
      <el-table-column label="金额" min-width="100">
        <template #default="scope">¥{{ scope.row.amount.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column label="状态" min-width="100">
        <template #default="scope">
          <el-tag :type="getStatusTagType(scope.row.status)">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="下单时间" min-width="170" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getOrders } from '../../mock/api'
import type { Order, OrderStatus } from '../../types'

const list = ref<Order[]>([])
const status = ref<'全部' | OrderStatus>('全部')

const statusList: Array<'全部' | OrderStatus> = ['全部', '待付款', '待发货', '已发货', '已完成', '已取消']

const filteredList = computed(() => {
  if (status.value === '全部') return list.value
  return list.value.filter((item) => item.status === status.value)
})

const statusTagTypeMap: Record<OrderStatus, 'warning' | 'primary' | 'success' | 'info' | 'danger'> = {
  待付款: 'warning',
  待发货: 'primary',
  已发货: 'success',
  已完成: 'info',
  已取消: 'danger',
}

const getStatusTagType = (currentStatus: OrderStatus) => statusTagTypeMap[currentStatus]

onMounted(async () => {
  list.value = await getOrders()
})
</script>

<style scoped lang="scss"></style>
