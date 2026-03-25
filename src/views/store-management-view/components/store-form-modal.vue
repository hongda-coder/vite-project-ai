<template>
  <el-form label-width="90px">
    <el-form-item label="门店编码">
      <el-input v-model="form.code" placeholder="请输入门店编码" />
    </el-form-item>
    <el-form-item label="门店名称">
      <el-input v-model="form.name" placeholder="请输入门店名称" />
    </el-form-item>
    <el-form-item label="所属区域">
      <el-input v-model="form.region" placeholder="请输入所属区域" />
    </el-form-item>
    <el-form-item label="负责人">
      <el-input v-model="form.manager" placeholder="请输入负责人" />
    </el-form-item>
    <el-form-item label="联系电话">
      <el-input v-model="form.phone" placeholder="请输入联系电话" />
    </el-form-item>
    <el-form-item label="门店地址">
      <el-input v-model="form.address" type="textarea" :rows="2" placeholder="请输入门店地址" />
    </el-form-item>
    <el-form-item label="状态">
      <el-radio-group v-model="form.status">
        <el-radio label="营业中">营业中</el-radio>
        <el-radio label="暂停营业">暂停营业</el-radio>
      </el-radio-group>
    </el-form-item>
    <el-form-item>
      <el-button @click="props.onClose?.()">取消</el-button>
      <el-button type="primary" @click="submit">保存</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { Store } from '../../../types'

type StoreFormPayload = Omit<Store, 'id'>

const props = withDefaults(
  defineProps<{
    initialData?: Store
    onSubmit?: (payload: StoreFormPayload) => void
    onClose?: () => void
  }>(),
  {
    initialData: undefined,
    onSubmit: undefined,
    onClose: undefined,
  },
)

const form = reactive<StoreFormPayload>({
  code: props.initialData?.code || '',
  name: props.initialData?.name || '',
  region: props.initialData?.region || '',
  manager: props.initialData?.manager || '',
  phone: props.initialData?.phone || '',
  address: props.initialData?.address || '',
  status: props.initialData?.status || '营业中',
})

const submit = () => {
  props.onSubmit?.({ ...form })
  props.onClose?.()
}
</script>

<style scoped lang="scss"></style>
