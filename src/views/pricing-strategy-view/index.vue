<template>
  <div>
    <div class="page-head">
      <h3 class="page-title">调价策略</h3>
      <div class="actions">
        <el-select v-model="selectedStoreId" placeholder="选择门店" clearable style="width: 220px">
          <el-option v-for="store in stores" :key="store.id" :label="store.name" :value="store.id" />
        </el-select>
        <el-input v-model="keyword" class="input" placeholder="按药品名搜索" clearable />
        <el-button type="primary" @click="openCreateStrategyModal">新增调价策略</el-button>
      </div>
    </div>

    <el-table :data="filteredList" stripe style="width: 100%">
      <el-table-column prop="storeName" label="门店" min-width="130" />
      <el-table-column prop="medicineName" label="药品" min-width="150" />
      <el-table-column label="成本价" min-width="100">
        <template #default="scope">¥{{ scope.row.costPrice.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column label="售价" min-width="100">
        <template #default="scope">¥{{ scope.row.salePrice.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column label="会员价" min-width="100">
        <template #default="scope">¥{{ scope.row.memberPrice.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column prop="updatedBy" label="调价人" min-width="100" />
      <el-table-column prop="updatedAt" label="更新时间" min-width="160" />
      <el-table-column label="操作" min-width="150" fixed="right">
        <template #default="scope">
          <el-button link type="primary" @click="openEditStrategyModal(scope.row)">编辑</el-button>
          <el-button link type="danger" @click="removeStrategy(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMedicines, getPriceStrategies, getStores } from '../../mock/api'
import { openModal } from '../../utils/utils'
import type { Medicine, PriceStrategy, Store } from '../../types'
import PriceStrategyFormModal from './components/price-strategy-form-modal.vue'

type PriceStrategyFormPayload = Omit<PriceStrategy, 'id' | 'storeName' | 'medicineName' | 'updatedAt'>

const list = ref<PriceStrategy[]>([])
const stores = ref<Store[]>([])
const medicines = ref<Medicine[]>([])
const selectedStoreId = ref<number | undefined>(undefined)
const keyword = ref('')

const storeMap = computed(() => new Map(stores.value.map((item) => [item.id, item.name])))
const medicineMap = computed(() => new Map(medicines.value.map((item) => [item.id, item.name])))

const filteredList = computed(() => {
  return list.value.filter((item) => {
    const byStore = selectedStoreId.value ? item.storeId === selectedStoreId.value : true
    const byKeyword = keyword.value.trim()
      ? item.medicineName.toLowerCase().includes(keyword.value.trim().toLowerCase())
      : true
    return byStore && byKeyword
  })
})

const nowTime = () => {
  const d = new Date()
  const p = (n: number) => `${n}`.padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

const validatePayload = (payload: PriceStrategyFormPayload) => {
  if (!payload.storeId || !payload.medicineId) {
    ElMessage.warning('请选择门店和药品')
    return false
  }
  if (payload.costPrice < 0 || payload.salePrice < 0 || payload.memberPrice < 0) {
    ElMessage.warning('价格不能为负数')
    return false
  }
  return true
}

const saveStrategy = (payload: PriceStrategyFormPayload, editId?: number) => {
  if (!validatePayload(payload)) return

  const storeName = storeMap.value.get(payload.storeId) || ''
  const medicineName = medicineMap.value.get(payload.medicineId) || ''

  if (typeof editId === 'number') {
    const target = list.value.find((item) => item.id === editId)
    if (!target) return
    Object.assign(target, {
      ...payload,
      storeName,
      medicineName,
      updatedAt: nowTime(),
    })
    ElMessage.success('调价策略已更新')
    return
  }

  const maxId = list.value.length ? Math.max(...list.value.map((item) => item.id)) : 0
  list.value.unshift({
    id: maxId + 1,
    ...payload,
    storeName,
    medicineName,
    updatedAt: nowTime(),
  })
  ElMessage.success('调价策略新增成功')
}

const openCreateStrategyModal = () => {
  openModal({
    title: '新增调价策略',
    width: '620px',
    component: PriceStrategyFormModal,
    componentProps: {
      stores: stores.value,
      medicines: medicines.value,
      onSubmit: (payload: PriceStrategyFormPayload) => saveStrategy(payload),
    },
  })
}

const openEditStrategyModal = (row: PriceStrategy) => {
  openModal({
    title: '编辑调价策略',
    width: '620px',
    component: PriceStrategyFormModal,
    componentProps: {
      initialData: row,
      stores: stores.value,
      medicines: medicines.value,
      onSubmit: (payload: PriceStrategyFormPayload) => saveStrategy(payload, row.id),
    },
  })
}

const removeStrategy = async (row: PriceStrategy) => {
  await ElMessageBox.confirm(`确认删除「${row.storeName}-${row.medicineName}」调价策略吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(async () => {
  list.value = await getPriceStrategies()
  stores.value = await getStores()
  medicines.value = await getMedicines()
})
</script>

<style scoped lang="scss"></style>
