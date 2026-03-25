<template>
  <div class="store-products">
    <div class="page-head">
      <h3 class="page-title">网点商品</h3>
      <div class="actions">
        <el-select v-model="storeId" placeholder="选择门店" class="input">
          <el-option v-for="store in stores" :key="store.id" :label="store.name" :value="store.id" />
        </el-select>
        <el-input v-model="keyword" class="input" placeholder="按商品名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增网点商品</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" min-width="70" />
        <el-table-column prop="storeName" label="门店名称" min-width="150" />
        <el-table-column prop="productName" label="商品名称" min-width="180">
          <template #default="scope">
            <div class="product-info">
              <img v-if="scope.row.imageUrl" :src="scope.row.imageUrl" alt="商品图片" class="product-image" />
              <span>{{ scope.row.productName }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="价格" min-width="100">
          <template #default="scope">¥{{ scope.row.price.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" min-width="80" />
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '上架' ? 'success' : 'warning'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="200" fixed="right">
          <template #default="scope">
            <el-button
              link
              type="primary"
              @click="toggleStatus(scope.row)"
            >
              {{ scope.row.status === '上架' ? '下架' : '上架' }}
            </el-button>
            <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="removeStoreProduct(scope.row)">删除</el-button>
          </template>
        </el-table-column>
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
        prev-text="上一页"
        next-text="下一页"
        jumper-text="前往"
        size-text="条/页"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getStoreProducts, getStores } from '@/mock/api'
import type { StoreProduct, Store } from '@/types'

const stores = ref<Store[]>([])
const storeId = ref<number | undefined>(undefined)
const list = ref<StoreProduct[]>([])
const keyword = ref('')

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)

const filteredList = computed(() => {
  let result = list.value
  
  if (storeId.value) {
    result = result.filter(item => item.storeId === storeId.value)
  }
  
  const text = keyword.value.trim().toLowerCase()
  if (text) {
    result = result.filter(item => item.productName.toLowerCase().includes(text))
  }
  
  return result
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

const openCreateDialog = () => {
  // 这里可以添加创建网点商品的逻辑
  ElMessage.info('新增网点商品功能开发中')
}

const openEditDialog = (row: StoreProduct) => {
  // 这里可以添加编辑网点商品的逻辑
  console.log(row)
  ElMessage.info('编辑网点商品功能开发中')
}

const removeStoreProduct = async (row: StoreProduct) => {
  await ElMessageBox.confirm(`确认删除网点商品「${row.productName}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

const toggleStatus = async (row: StoreProduct) => {
  const newStatus = row.status === '上架' ? '下架' : '上架'
  await ElMessageBox.confirm(`确认${newStatus}商品「${row.productName}」吗？`, '状态确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  
  const index = list.value.findIndex(item => item.id === row.id)
  if (index !== -1) {
    list.value[index] = {
      ...list.value[index],
      status: newStatus,
      updatedAt: new Date().toISOString()
    }
    ElMessage.success(`商品已${newStatus}`)
  }
}

onMounted(async () => {
  try {
    // 从API获取数据
    stores.value = await getStores()
    list.value = await getStoreProducts()
  } catch (error) {
    ElMessage.error('获取数据失败')
    console.error('获取数据失败:', error)
  }
})
</script>

<style scoped lang="scss">
.store-products {
  height: 100%;
  display: flex;
  flex-direction: column;
  
  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 16px;
    
    .page-title {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
    }
    
    .actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .input {
      width: 200px;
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

.product-info {
  display: flex;
  align-items: center;
  gap: 10px;
  
  .product-image {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 4px;
  }
}
</style>