<template>
  <div class="product-library">
    <div class="page-head">
      <h3 class="page-title">商品库</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按商品名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增商品</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="商品ID" min-width="100" />
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column prop="code" label="商品编码" min-width="120" />
        <el-table-column prop="categoryName" label="商品分类" min-width="120" />
        <el-table-column prop="specification" label="规格" min-width="150" />
        <el-table-column prop="unit" label="基本单位" min-width="100" />
        <el-table-column label="销售价格" min-width="100">
          <template #default="scope">¥{{ scope.row.salePrice.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" min-width="80" />
        <el-table-column prop="manufacturer" label="生产厂家" min-width="150" />
        <el-table-column prop="batchNumber" label="批号" min-width="120" />
        <el-table-column prop="productionDate" label="生产日期" min-width="120" />
        <el-table-column prop="expiryDate" label="有效期" min-width="120" />
        <el-table-column prop="approvalNumber" label="批准文号" min-width="150" />
        <el-table-column label="展示状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.displayStatus === '展示' ? 'success' : 'warning'">
              {{ scope.row.displayStatus }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="150" fixed="right">
          <template #default="scope">
            <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="removeProduct(scope.row)">删除</el-button>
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
import { getProducts } from '@/mock/api'
import type { Product } from '@/types'

const list = ref<Product[]>([])
const keyword = ref('')

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)

const filteredList = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  if (!text) return list.value
  return list.value.filter((item) => item.name.toLowerCase().includes(text))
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
  // 这里可以添加创建商品的逻辑
  ElMessage.info('新增商品功能开发中')
}

const openEditDialog = (row: Product) => {
  // 这里可以添加编辑商品的逻辑
  console.log(row)
  ElMessage.info('编辑商品功能开发中')
}

const removeProduct = async (row: Product) => {
  await ElMessageBox.confirm(`确认删除商品「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(async () => {
  try {
    list.value = await getProducts()
  } catch (error) {
    ElMessage.error('获取商品数据失败')
    console.error('获取商品数据失败:', error)
  }
})
</script>

<style scoped lang="scss">
.product-library {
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
      width: 280px;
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