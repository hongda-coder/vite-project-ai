<template>
  <div class="banned-products">
    <div class="page-head">
      <h3 class="page-title">禁售商品</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按商品名称搜索" clearable />
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="商品ID" min-width="100" />
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column prop="category" label="商品分类" min-width="120" />
        <el-table-column prop="banReason" label="禁售原因" min-width="200" show-overflow-tooltip />
        <el-table-column prop="banTime" label="禁售时间" min-width="170" />
        <el-table-column label="操作" min-width="150" fixed="right">
          <template #default="scope">
            <el-button link type="primary" @click="liftBan(scope.row)">解除禁售</el-button>
            <el-button link type="danger" @click="removeBannedProduct(scope.row)">删除</el-button>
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

interface BannedProduct {
  id: number
  name: string
  category: string
  banReason: string
  banTime: string
  createdAt: string
}

const list = ref<BannedProduct[]>([])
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

const liftBan = (row: BannedProduct) => {
  // 这里可以添加解除禁售的逻辑
  console.log('解除禁售', row)
  ElMessage.info('解除禁售功能开发中')
}

const removeBannedProduct = async (row: BannedProduct) => {
  await ElMessageBox.confirm(`确认删除禁售商品「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(() => {
  // 模拟数据
  const categories = ['药品', '保健品', '医疗器械', '美妆个护', '食品饮料']
  const banReasons = ['违反平台规定', '产品质量问题', '虚假宣传', '过期商品', '侵权商品']
  
  list.value = Array.from({ length: 15 }, (_, index) => ({
    id: index + 1,
    name: `禁售商品${index + 1}`,
    category: categories[index % categories.length],
    banReason: banReasons[index % banReasons.length],
    banTime: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  }))
})
</script>

<style scoped lang="scss">
.banned-products {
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