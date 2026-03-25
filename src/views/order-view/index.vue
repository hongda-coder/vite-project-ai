<template>
  <div class="order-page">
    <div class="page-head">
      <el-radio-group v-model="status" size="small">
        <el-radio-button v-for="item in statusList" :key="item" :label="item">{{ item }}</el-radio-button>
      </el-radio-group>
    </div>
    
    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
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
    
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="filteredList.length"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getOrders } from '@/mock/api'
import type { Order, OrderStatus } from '@/types'

const list = ref<Order[]>([])
const status = ref<'全部' | OrderStatus>('全部')

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)

const statusList: Array<'全部' | OrderStatus> = ['全部', '待付款', '待发货', '已发货', '已完成', '已取消']

const filteredList = computed(() => {
  if (status.value === '全部') return list.value
  return list.value.filter((item) => item.status === status.value)
})

const paginatedList = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredList.value.slice(start, end)
})

const handleSizeChange = (size: number) => {
  pageSize.value = size
  currentPage.value = 1
}

const handleCurrentChange = (current: number) => {
  currentPage.value = current
}

const statusTagTypeMap: Record<OrderStatus, 'warning' | 'primary' | 'success' | 'info' | 'danger'> = {
  '待付款': 'warning',
  '待发货': 'primary',
  '已发货': 'success',
  '已完成': 'info',
  '已取消': 'danger',
}

const getStatusTagType = (currentStatus: OrderStatus) => statusTagTypeMap[currentStatus]

onMounted(async () => {
  list.value = await getOrders()
})
</script>

<style scoped lang="scss">
.order-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .page-title {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
    }
  }
  
  .table-container {
    flex: 1;
    overflow: auto;
  }
}



.pagination-container {
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: center;
  height: 40px;
}
</style>
