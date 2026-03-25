<template>
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-checkbox-group v-model="selectedPermissions">
      <el-checkbox v-for="permission in allPermissions" :key="permission" :label="permission">
        {{ formatPermission(permission) }}
      </el-checkbox>
    </el-checkbox-group>
  </dialog-wrapper>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import DialogWrapper from '@/components/dialog-wrapper.vue'

interface Props {
  permissions?: string[]
  allPermissions: string[]
  onSubmit: (permissions: string[]) => void
  onClose: () => void
}

const props = defineProps<Props>()

const selectedPermissions = ref<string[]>(props.permissions ? [...props.permissions] : [])

watch(() => props.permissions, (newPermissions) => {
  if (newPermissions) {
    selectedPermissions.value = [...newPermissions]
  }
})

const formatPermission = (permission: string) => {
  const permissionMap: Record<string, string> = {
    'dashboard:view': '数据概览 - 查看',
    'products:view': '商品管理 - 查看',
    'products:edit': '商品管理 - 编辑',
    'stores:view': '门店管理 - 查看',
    'stores:edit': '门店管理 - 编辑',
    'orders:view': '订单管理 - 查看',
    'orders:edit': '订单管理 - 编辑',
    'users:view': '用户管理 - 查看',
    'users:edit': '用户管理 - 编辑',
    'inventory:view': '库存预警 - 查看',
    'pricing:view': '调价策略 - 查看',
    'pricing:edit': '调价策略 - 编辑',
    'promotions:view': '促销管理 - 查看',
    'promotions:edit': '促销管理 - 编辑'
  }
  return permissionMap[permission] || permission
}

const emitClose = () => {
  props.onClose()
}

const emitSubmit = () => {
  props.onSubmit(selectedPermissions.value)
  props.onClose()
}
</script>