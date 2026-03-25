<template>
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-form :model="roleForm" :rules="roleRules" ref="roleFormRef">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="roleForm.username" disabled />
      </el-form-item>
      <el-form-item label="角色" prop="roleId">
        <el-select v-model="roleForm.roleId" placeholder="请选择角色">
          <el-option
            v-for="role in roles"
            :key="role.id"
            :label="role.name"
            :value="role.id"
          >
            {{ role.name }} - {{ role.description }}
          </el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </dialog-wrapper>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { Role } from '@/types'
import DialogWrapper from '@/components/dialog-wrapper.vue'

interface Props {
  username: string
  roleId: number
  roles: Role[]
  onSubmit: (roleId: number) => void
  onClose: () => void
}

const props = defineProps<Props>()

const roleFormRef = ref()
const roleForm = reactive({
  username: props.username,
  roleId: props.roleId
})

const roleRules = {
  roleId: [
    { required: true, message: '请选择角色', trigger: 'blur' }
  ]
}

const emitClose = () => {
  props.onClose()
}

const emitSubmit = async () => {
  if (!roleFormRef.value) return
  
  await roleFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      props.onSubmit(roleForm.roleId)
      props.onClose()
    }
  })
}
</script>