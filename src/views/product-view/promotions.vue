<template>
  <div class="promotions">
    <div class="page-head">
      <h3 class="page-title">促销管理</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按促销名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增促销方案</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" min-width="70" />
        <el-table-column prop="name" label="促销名称" min-width="200" />
        <el-table-column prop="type" label="促销类型" min-width="120">
          <template #default="scope">
            <el-tag :type="getTypeTagType(scope.row.type)">
              {{ scope.row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="促销描述" min-width="250" />
        <el-table-column label="活动时间" min-width="200">
          <template #default="scope">
            {{ formatDate(scope.row.startDate) }} - {{ formatDate(scope.row.endDate) }}
          </template>
        </el-table-column>
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '启用' ? 'success' : 'warning'">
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
              {{ scope.row.status === '启用' ? '停用' : '启用' }}
            </el-button>
            <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button link type="danger" @click="removePromotion(scope.row)">删除</el-button>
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
import { getPromotions } from '@/mock/api'
import type { Promotion } from '@/types'

const list = ref<Promotion[]>([])
const keyword = ref('')

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)

const filteredList = computed(() => {
  let result = list.value
  
  const text = keyword.value.trim().toLowerCase()
  if (text) {
    result = result.filter(item => item.name.toLowerCase().includes(text))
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
  // 这里可以添加创建促销方案的逻辑
  ElMessage.info('新增促销方案功能开发中')
}

const openEditDialog = (row: Promotion) => {
  // 这里可以添加编辑促销方案的逻辑
  console.log(row)
  ElMessage.info('编辑促销方案功能开发中')
}

const removePromotion = async (row: Promotion) => {
  await ElMessageBox.confirm(`确认删除促销方案「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

const toggleStatus = async (row: Promotion) => {
  const newStatus = row.status === '启用' ? '停用' : '启用'
  await ElMessageBox.confirm(`确认${newStatus}促销方案「${row.name}」吗？`, '状态确认', {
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
    ElMessage.success(`促销方案已${newStatus}`)
  }
}

const getTypeTagType = (type: string) => {
  switch (type) {
    case '满减':
      return 'danger'
    case '折扣':
      return 'warning'
    case '买赠':
      return 'success'
    default:
      return 'info'
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

onMounted(async () => {
  try {
    // 从API获取数据
    list.value = await getPromotions()
  } catch (error) {
    ElMessage.error('获取数据失败')
    console.error('获取数据失败:', error)
  }
})
</script>

<style scoped lang="scss">
.promotions {
  height: 100%;
  display: flex;
  flex-direction: column;

  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #e4e7ed;

    .page-title {
      font-size: 18px;
      font-weight: 600;
      margin: 0;
    }

    .actions {
      display: flex;
      gap: 10px;
      align-items: center;

      .input {
        width: 240px;
      }
    }
  }

  .table-container {
    flex: 1;
    overflow: auto;
  }

  .pagination-container {
    border-top: 1px solid #e4e7ed;
    display: flex;
    justify-content: center;
    height: 40px;
  }
}
</style>