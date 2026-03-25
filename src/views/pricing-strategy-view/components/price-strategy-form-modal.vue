<template>
  <el-form label-width="92px">
    <el-form-item label="门店">
      <el-select v-model="form.storeId" placeholder="请选择门店" style="width: 100%">
        <el-option v-for="item in stores" :key="item.id" :label="item.name" :value="item.id" />
      </el-select>
    </el-form-item>
    <el-form-item label="药品">
      <el-select v-model="form.medicineId" placeholder="请选择药品" style="width: 100%" filterable>
        <el-option v-for="item in medicines" :key="item.id" :label="item.name" :value="item.id" />
      </el-select>
    </el-form-item>
    <el-form-item label="成本价">
      <el-input-number v-model="form.costPrice" :min="0" :precision="2" :step="1" style="width: 100%" />
    </el-form-item>
    <el-form-item label="售价">
      <el-input-number v-model="form.salePrice" :min="0" :precision="2" :step="1" style="width: 100%" />
    </el-form-item>
    <el-form-item label="会员价">
      <el-input-number v-model="form.memberPrice" :min="0" :precision="2" :step="1" style="width: 100%" />
    </el-form-item>
    <el-form-item label="调价人">
      <el-input v-model="form.updatedBy" placeholder="请输入调价人" />
    </el-form-item>
    <el-form-item>
      <el-button @click="props.onClose?.()">取消</el-button>
      <el-button type="primary" @click="submit">保存</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { Medicine, PriceStrategy, Store } from '../../../types'

type PriceStrategyFormPayload = Omit<PriceStrategy, 'id' | 'storeName' | 'medicineName' | 'updatedAt'>

const props = withDefaults(
  defineProps<{
    initialData?: PriceStrategy
    stores: Store[]
    medicines: Medicine[]
    onSubmit?: (payload: PriceStrategyFormPayload) => void
    onClose?: () => void
  }>(),
  {
    initialData: undefined,
    onSubmit: undefined,
    onClose: undefined,
  },
)

const form = reactive<PriceStrategyFormPayload>({
  storeId: props.initialData?.storeId || 0,
  medicineId: props.initialData?.medicineId || 0,
  costPrice: props.initialData?.costPrice || 0,
  salePrice: props.initialData?.salePrice || 0,
  memberPrice: props.initialData?.memberPrice || 0,
  updatedBy: props.initialData?.updatedBy || '系统管理员',
})

const submit = () => {
  props.onSubmit?.({ ...form })
  props.onClose?.()
}
</script>

<style scoped lang="scss"></style>
