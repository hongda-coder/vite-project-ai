<template>
  <div>
    <div class="page-head">
      <h3 class="page-title">门店管理</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按门店名/区域搜索" clearable />
        <el-button type="primary" @click="openCreateStoreModal">新增门店</el-button>
      </div>
    </div>

    <el-table :data="filteredList" stripe style="width: 100%">
      <el-table-column prop="code" label="门店编码" min-width="100" />
      <el-table-column prop="name" label="门店名称" min-width="140" />
      <el-table-column prop="region" label="所属区域" min-width="100" />
      <el-table-column prop="manager" label="负责人" min-width="90" />
      <el-table-column prop="phone" label="联系电话" min-width="130" />
      <el-table-column prop="address" label="门店地址" min-width="200" show-overflow-tooltip />
      <el-table-column label="状态" min-width="100">
        <template #default="scope">
          <el-tag :type="scope.row.status === '营业中' ? 'success' : 'warning'">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" min-width="150" fixed="right">
        <template #default="scope">
          <el-button link type="primary" @click="openEditStoreModal(scope.row)">编辑</el-button>
          <el-button link type="danger" @click="removeStore(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getStores } from '../../mock/api'
import { openModal } from '../../utils/utils'
import type { Store } from '../../types'
import StoreFormModal from './components/store-form-modal.vue'

type StoreFormPayload = Omit<Store, 'id'>

const list = ref<Store[]>([])
const keyword = ref('')

const filteredList = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  if (!text) return list.value
  return list.value.filter((item) => item.name.toLowerCase().includes(text) || item.region.toLowerCase().includes(text))
})

const validateStore = (payload: StoreFormPayload) => {
  if (!payload.code.trim() || !payload.name.trim() || !payload.region.trim() || !payload.manager.trim()) {
    ElMessage.warning('请完整填写门店信息')
    return false
  }
  return true
}

const saveStore = (payload: StoreFormPayload, editId?: number) => {
  if (!validateStore(payload)) return

  if (typeof editId === 'number') {
    const target = list.value.find((item) => item.id === editId)
    if (!target) return
    Object.assign(target, payload)
    ElMessage.success('门店信息已更新')
    return
  }

  const maxId = list.value.length ? Math.max(...list.value.map((item) => item.id)) : 0
  list.value.unshift({ id: maxId + 1, ...payload })
  ElMessage.success('门店新增成功')
}

const openCreateStoreModal = () => {
  openModal({
    title: '新增门店',
    width: '560px',
    component: StoreFormModal,
    componentProps: {
      onSubmit: (payload: StoreFormPayload) => saveStore(payload),
    },
  })
}

const openEditStoreModal = (row: Store) => {
  openModal({
    title: '编辑门店',
    width: '560px',
    component: StoreFormModal,
    componentProps: {
      initialData: row,
      onSubmit: (payload: StoreFormPayload) => saveStore(payload, row.id),
    },
  })
}

const removeStore = async (row: Store) => {
  await ElMessageBox.confirm(`确认删除门店「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  list.value = list.value.filter((item) => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(async () => {
  list.value = await getStores()
})
</script>

<style scoped lang="scss"></style>
