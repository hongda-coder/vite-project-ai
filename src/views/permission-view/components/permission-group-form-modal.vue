<template>
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-form :model="permissionGroupForm" :rules="permissionGroupRules" ref="permissionGroupFormRef">
      <el-form-item label="权限组名称" prop="name">
        <el-input v-model="permissionGroupForm.name" placeholder="请输入权限组名称" />
      </el-form-item>
      <el-form-item label="权限组描述" prop="description">
        <el-input
          v-model="permissionGroupForm.description"
          type="textarea"
          placeholder="请输入权限组描述"
          :rows="3"
        />
      </el-form-item>
      <el-form-item label="包含权限" prop="permissions">
        <el-checkbox-group v-model="permissionGroupForm.permissions">
          <el-checkbox v-for="permission in allPermissions" :key="permission" :label="permission">
            {{ formatPermission(permission) }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>
    </el-form>
  </dialog-wrapper>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import DialogWrapper from '@/components/dialog-wrapper.vue'

interface Props {
  name?: string
  description?: string
  permissions?: string[]
  allPermissions: string[]
  onSubmit: (data: { name: string; description: string; permissions: string[] }) => void
  onClose: () => void
}

const props = defineProps<Props>()

const permissionGroupFormRef = ref()
const permissionGroupForm = reactive({
  name: props.name || '',
  description: props.description || '',
  permissions: props.permissions ? [...props.permissions] : []
})

const permissionGroupRules = {
  name: [
    { required: true, message: '请输入权限组名称', trigger: 'blur' },
    { min: 2, max: 20, message: '权限组名称长度在 2 到 20 个字符之间', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入权限组描述', trigger: 'blur' }
  ],
  permissions: [
    { required: true, message: '请至少选择一个权限', trigger: 'blur' }
  ]
}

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

const emitSubmit = async () => {
  if (!permissionGroupFormRef.value) return
  
  await permissionGroupFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      props.onSubmit({
        name: permissionGroupForm.name,
        description: permissionGroupForm.description,
        permissions: permissionGroupForm.permissions
      })
      props.onClose()
    }
  })
}
</script>