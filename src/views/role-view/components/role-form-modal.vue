<template>
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-form :model="roleForm" :rules="roleRules" ref="roleFormRef">
      <el-form-item label="角色名称" prop="name">
        <el-input v-model="roleForm.name" placeholder="请输入角色名称" />
      </el-form-item>
      <el-form-item label="角色描述" prop="description">
        <el-input
          v-model="roleForm.description"
          type="textarea"
          placeholder="请输入角色描述"
          :rows="3"
        />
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
  onSubmit: (data: { name: string; description: string }) => void
  onClose: () => void
}

const props = defineProps<Props>()

const roleFormRef = ref()
const roleForm = reactive({
  name: props.name || '',
  description: props.description || ''
})

const roleRules = {
  name: [
    { required: true, message: '请输入角色名称', trigger: 'blur' },
    { min: 2, max: 20, message: '角色名称长度在 2 到 20 个字符之间', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入角色描述', trigger: 'blur' }
  ]
}

const emitClose = () => {
  props.onClose()
}

const emitSubmit = async () => {
  if (!roleFormRef.value) return
  
  await roleFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      props.onSubmit({
        name: roleForm.name,
        description: roleForm.description
      })
      props.onClose()
    }
  })
}
</script>