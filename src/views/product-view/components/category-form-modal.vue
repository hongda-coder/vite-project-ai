<template>
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-form
      :model="categoryForm"
      :rules="rules"
      ref="categoryFormRef"
      label-width="80px"
    >
      <el-form-item label="分类名称" prop="name">
        <el-input v-model="categoryForm.name" placeholder="请输入分类名称" />
      </el-form-item>
      <el-form-item v-if="categoryForm.parentId !== 0" label="父分类" prop="parentId">
        <el-select v-model="categoryForm.parentId" disabled>
          <el-option
            v-for="category in categories"
            :key="category.id"
            :label="category.name"
            :value="category.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="排序" prop="sort">
        <el-input-number v-model="categoryForm.sort" :min="1" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="categoryForm.status">
          <el-option label="启用" value="启用" />
          <el-option label="禁用" value="禁用" />
        </el-select>
      </el-form-item>
    </el-form>
  </dialog-wrapper>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import DialogWrapper from '@/components/dialog-wrapper.vue'

interface Category {
  id: number
  name: string
  parentId: number
  level: number
  sort: number
  status: '启用' | '禁用'
  createdAt: string
  productCount: number
  children?: Category[]
  hasChildren?: boolean
}

interface Props {
  category?: Category
  categories: Category[]
  onSubmit: (data: Category) => void
  onClose: () => void
}

const props = defineProps<Props>()

const categoryFormRef = ref()
const categoryForm = reactive({
  id: props.category?.id || 0,
  name: props.category?.name || '',
  parentId: props.category?.parentId || 0,
  level: props.category?.level || 1,
  sort: props.category?.sort || 1,
  status: props.category?.status || '启用' as '启用' | '禁用'
})

const rules = {
  name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { min: 1, max: 50, message: '分类名称长度在 1 到 50 个字符', trigger: 'blur' }
  ],
  sort: [
    { required: true, message: '请输入排序值', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

const emitClose = () => {
  props.onClose()
}

const emitSubmit = async () => {
  const valid = await categoryFormRef.value?.validate().catch(() => false)
  if (!valid) return
  
  const submitData: Category = {
    ...categoryForm,
    createdAt: props.category?.createdAt || new Date().toISOString(),
    productCount: props.category?.productCount || 0
  }
  
  props.onSubmit(submitData)
  props.onClose()
}
</script>