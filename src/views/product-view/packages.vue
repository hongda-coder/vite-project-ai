<template>
  <div class="product-packages">
    <div class="page-head">
      <h3 class="page-title">套餐商品</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按套餐名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增套餐</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="套餐ID" min-width="100" />
        <el-table-column prop="name" label="套餐名称" min-width="180" />
        <el-table-column prop="productCount" label="包含商品数" min-width="120" />
        <el-table-column label="套餐价格" min-width="100">
          <template #default="scope">¥{{ scope.row.price.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="原价" min-width="100">
          <template #default="scope">¥{{ scope.row.originalPrice.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '上架' ? 'success' : 'warning'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="150" fixed="right">
          <template #default="scope">
            <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="removePackage(scope.row)">删除</el-button>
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

interface Package {
  id: number
  name: string
  productCount: number
  price: number
  originalPrice: number
  status: '上架' | '下架'
  createdAt: string
}

const list = ref<Package[]>([])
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
  // 这里可以添加创建套餐的逻辑
  ElMessage.info('新增套餐功能开发中')
}

const openEditDialog = (row: Package) => {
  // 这里可以添加编辑套餐的逻辑
  console.log(row)
  ElMessage.info('编辑套餐功能开发中')
}

const removePackage = async (row: Package) => {
  await ElMessageBox.confirm(`确认删除套餐「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(() => {
  // 模拟数据
  list.value = Array.from({ length: 30 }, (_, index) => ({
    id: index + 1,
    name: `套餐${index + 1}`,
    productCount: Math.floor(Math.random() * 5) + 2,
    price: Math.random() * 2000 + 500,
    originalPrice: Math.random() * 1000 + 2500,
    status: index % 2 === 0 ? '上架' : '下架',
    createdAt: new Date().toISOString(),
  }))
})
</script>

<style scoped lang="scss">
.product-packages {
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