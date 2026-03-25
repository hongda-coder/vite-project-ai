<template>
  <div class="medicine-page">
    <div class="page-head">
      <div>
        <h3 class="page-title">药品管理</h3>
        <p class="sub-text">统一维护门店药品、分类标签与价格策略信息</p>
      </div>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按药品名或分类搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增药品</el-button>
      </div>
    </div>

    <div class="table-container">
      <div class="table-scroll-wrap">
        <el-table :data="paginatedList" border stripe class="medicine-table">
          <el-table-column prop="storeName" label="门店" min-width="120" />
          <el-table-column prop="name" label="药品名称" min-width="150" />
          <el-table-column prop="category" label="药品分类" min-width="110" />
          <el-table-column label="药品标签" min-width="110">
            <template #default="scope">
              <el-tag type="warning" effect="plain" round>{{ scope.row.medicineTag }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="来源渠道" min-width="120">
            <template #default="scope">
              <el-tag effect="plain" round>{{ scope.row.sourceChannel }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="销售状态" min-width="100">
            <template #default="scope">
              <el-tag :type="scope.row.salesStatus === '在售' ? 'success' : 'info'" round>{{ scope.row.salesStatus }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="specification" label="规格" min-width="120" />
          <el-table-column label="成本价" min-width="100">
            <template #default="scope">¥{{ scope.row.costPrice.toFixed(2) }}</template>
          </el-table-column>
          <el-table-column label="售价" min-width="100">
            <template #default="scope">¥{{ scope.row.salePrice.toFixed(2) }}</template>
          </el-table-column>
          <el-table-column label="会员价" min-width="100">
            <template #default="scope">¥{{ scope.row.memberPrice.toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" min-width="90" />
          <el-table-column prop="sales" label="销量" min-width="90" />
          <el-table-column label="OTC" min-width="90">
            <template #default="scope">
              <el-tag :type="scope.row.otc ? 'success' : 'info'">
                {{ scope.row.otc ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="150" fixed="right">
            <template #default="scope">
              <el-button link type="primary" @click="openEditDialog(scope.row)">编辑</el-button>
              <el-button link type="danger" @click="removeMedicine(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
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
import { getMedicines } from '@/mock/api'
import type { Medicine } from '@/types'
import { openModal } from '@/utils/utils'
import MedicineFormModal from './components/medicine-form-modal.vue'

const list = ref<Medicine[]>([])
const keyword = ref('')
type MedicineFormPayload = Omit<Medicine, 'id'>

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)

const filteredList = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  if (!text) return list.value
  return list.value.filter((item) => item.name.toLowerCase().includes(text) || item.category.toLowerCase().includes(text))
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
  openModal({
    title: '新增药品',
    width: '560px',
    height: '80%',
    component: MedicineFormModal,
    componentProps: {
      onSubmit: (payload: MedicineFormPayload) => submitForm(payload),
    },
  })
}

const openEditDialog = (row: Medicine) => {
  openModal({
    title: '编辑药品',
    width: '560px',
    height: '80%',
    component: MedicineFormModal,
    componentProps: {
      initialData: row,
      onSubmit: (payload: MedicineFormPayload) => submitForm(payload, row.id),
    },
  })
}

const validateForm = (form: MedicineFormPayload) => {
  if (
    !form.storeName.trim() ||
    !form.name.trim() ||
    !form.category.trim() ||
    !form.specification.trim() ||
    !form.manufacturer.trim() ||
    !form.medicineTag.trim() ||
    !form.sourceChannel.trim()
  ) {
    ElMessage.warning('请完整填写药品基础信息')
    return false
  }
  if (form.costPrice < 0 || form.salePrice < 0 || form.memberPrice < 0 || form.stock < 0 || form.sales < 0) {
    ElMessage.warning('价格、库存、销量不能为负数')
    return false
  }
  return true
}

const submitForm = (form: MedicineFormPayload, editId?: number) => {
  if (!validateForm(form)) return

  if (typeof editId === 'number') {
    const target = list.value.find((item) => item.id === editId)
    if (!target) return
    Object.assign(target, {
      ...form,
      costPrice: Number(form.costPrice),
      salePrice: Number(form.salePrice),
      memberPrice: Number(form.memberPrice),
      stock: Number(form.stock),
      sales: Number(form.sales),
    })
    ElMessage.success('药品信息已更新')
  } else {
    const maxId = list.value.length ? Math.max(...list.value.map((item) => item.id)) : 0
    list.value.unshift({
      id: maxId + 1,
      ...form,
      costPrice: Number(form.costPrice),
      salePrice: Number(form.salePrice),
      memberPrice: Number(form.memberPrice),
      stock: Number(form.stock),
      sales: Number(form.sales),
    })
    ElMessage.success('药品新增成功')
  }
}

const removeMedicine = async (row: Medicine) => {
  await ElMessageBox.confirm(`确认删除药品「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(async () => {
  list.value = await getMedicines()
})
</script>

<style scoped lang="scss">
.medicine-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
  
  .page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
    
    .page-title {
      margin: 0;
    }

    .sub-text {
      margin: 6px 0 0;
      font-size: 12px;
      color: #64748b;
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

  .medicine-table {
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    width: max-content;
    min-width: 100%;
  }

  .table-container {
    flex: 1;
    overflow: auto;
  }

  .table-scroll-wrap {
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
  }
}

.pagination-container {
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: center;
  height: 40px;
}
</style>
