<template>
  <div class="pre-sale-products">
    <div class="page-head">
      <h3 class="page-title">预售商品</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按商品名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增预售商品</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="商品ID" min-width="100" />
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column label="预售价格" min-width="100">
          <template #default="scope">¥{{ scope.row.preSalePrice.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="正式价格" min-width="100">
          <template #default="scope">¥{{ scope.row.officialPrice.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="preSaleStart" label="预售开始时间" min-width="170" />
        <el-table-column prop="preSaleEnd" label="预售结束时间" min-width="170" />
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '预售中' ? 'primary' : 'success'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="150" fixed="right">
          <template #default="scope">
            <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="removePreSaleProduct(scope.row)">删除</el-button>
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

interface PreSaleProduct {
  id: number
  name: string
  preSalePrice: number
  officialPrice: number
  preSaleStart: string
  preSaleEnd: string
  status: '预售中' | '已结束'
  createdAt: string
}

const list = ref<PreSaleProduct[]>([])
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
  // 这里可以添加创建预售商品的逻辑
  ElMessage.info('新增预售商品功能开发中')
}

const openEditDialog = (row: PreSaleProduct) => {
  // 这里可以添加编辑预售商品的逻辑
  console.log(row)
  ElMessage.info('编辑预售商品功能开发中')
}

const removePreSaleProduct = async (row: PreSaleProduct) => {
  await ElMessageBox.confirm(`确认删除预售商品「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(() => {
  // 模拟数据
  const now = new Date()
  
  list.value = Array.from({ length: 25 }, (_, index) => {
    const preSaleStart = new Date(now.getTime() - (index * 24 * 60 * 60 * 1000))
    const preSaleEnd = new Date(preSaleStart.getTime() + (7 * 24 * 60 * 60 * 1000))
    
    return {
      id: index + 1,
      name: `预售商品${index + 1}`,
      preSalePrice: Math.random() * 800 + 200,
      officialPrice: Math.random() * 400 + 1200,
      preSaleStart: preSaleStart.toISOString(),
      preSaleEnd: preSaleEnd.toISOString(),
      status: index % 2 === 0 ? '预售中' : '已结束',
      createdAt: new Date().toISOString(),
    }
  })
})
</script>

<style scoped lang="scss">
.pre-sale-products {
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