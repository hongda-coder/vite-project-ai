<template>
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-form :model="addressForm" :rules="rules" ref="addressFormRef" label-width="80px">
      <el-form-item label="姓名" prop="name">
        <el-input v-model="addressForm.name" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="addressForm.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="省份" prop="province">
        <el-input v-model="addressForm.province" placeholder="请输入省份" />
      </el-form-item>
      <el-form-item label="城市" prop="city">
        <el-input v-model="addressForm.city" placeholder="请输入城市" />
      </el-form-item>
      <el-form-item label="区县" prop="district">
        <el-input v-model="addressForm.district" placeholder="请输入区县" />
      </el-form-item>
      <el-form-item label="详细地址" prop="detail">
        <el-input
          v-model="addressForm.detail"
          placeholder="请输入详细地址"
          type="textarea"
          :rows="2"
        />
      </el-form-item>
      <el-form-item>
        <el-checkbox v-model="addressForm.isDefault">设为默认地址</el-checkbox>
      </el-form-item>
    </el-form>
  </dialog-wrapper>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { UserAddress } from '@/types'
import DialogWrapper from '@/components/dialog-wrapper.vue'

interface Props {
  address?: UserAddress
  userId: number
  onSubmit: (data: UserAddress) => void
  onClose: () => void
}

const props = defineProps<Props>()

const addressFormRef = ref()
const addressForm = reactive({
  id: props.address?.id || 0,
  userId: props.userId,
  name: props.address?.name || '',
  phone: props.address?.phone || '',
  province: props.address?.province || '',
  city: props.address?.city || '',
  district: props.address?.district || '',
  detail: props.address?.detail || '',
  isDefault: props.address?.isDefault || false
})

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  province: [{ required: true, message: '请输入省份', trigger: 'blur' }],
  city: [{ required: true, message: '请输入城市', trigger: 'blur' }],
  district: [{ required: true, message: '请输入区县', trigger: 'blur' }],
  detail: [{ required: true, message: '请输入详细地址', trigger: 'blur' }]
}

const emitClose = () => {
  props.onClose()
}

const emitSubmit = async () => {
  const valid = await addressFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  const submitData: UserAddress = {
    ...addressForm,
    createdAt: props.address?.createdAt || new Date().toISOString().split('T')[0]
  }
  
  props.onSubmit(submitData)
  props.onClose()
}
</script>