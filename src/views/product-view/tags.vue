<template>
  <div class="product-tags">
    <div class="page-head">
      <h3 class="page-title">商品标签</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按标签名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增标签</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="标签ID" min-width="80" />
        <el-table-column prop="name" label="标签名称" min-width="150" />
        <el-table-column prop="color" label="标签颜色" min-width="120">
          <template #default="scope">
            <div class="tag-color" :style="{ backgroundColor: scope.row.color }"></div>
            <span>{{ scope.row.color }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="productCount" label="关联商品数" min-width="120" />
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '启用' ? 'success' : 'warning'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="150" fixed="right">
          <template #default="scope">
            <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="removeTag(scope.row)">删除</el-button>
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

interface Tag {
  id: number
  name: string
  color: string
  productCount: number
  status: '启用' | '禁用'
  createdAt: string
}

const list = ref<Tag[]>([])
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
  // 这里可以添加创建标签的逻辑
  ElMessage.info('新增标签功能开发中')
}

const openEditDialog = (row: Tag) => {
  // 这里可以添加编辑标签的逻辑
  console.log(row)
  ElMessage.info('编辑标签功能开发中')
}

const removeTag = async (row: Tag) => {
  await ElMessageBox.confirm(`确认删除标签「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(() => {
  // 模拟数据
  const colors = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#909399']
  
  list.value = Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    name: `标签${index + 1}`,
    color: colors[index % colors.length],
    productCount: Math.floor(Math.random() * 50) + 1,
    status: index % 2 === 0 ? '启用' : '禁用',
    createdAt: new Date().toISOString(),
  }))
})
</script>

<style scoped lang="scss">
.product-tags {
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
  
  .tag-color {
    display: inline-block;
    width: 20px;
    height: 20px;
    border-radius: 4px;
    margin-right: 8px;
  }
}

.pagination-container {
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: center;
  height: 40px;
}
</style>