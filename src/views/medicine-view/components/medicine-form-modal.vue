<template>
  
  <dialog-wrapper @confirm="emitSubmit" @close="emitClose">
    <el-form label-width="88px">
      <el-form-item label="门店">
        <el-input v-model="form.storeName" placeholder="请输入门店名称" />
      </el-form-item>
      <el-form-item label="药品名称">
        <el-input v-model="form.name" placeholder="请输入药品名称" />
      </el-form-item>
      <el-form-item label="药品分类">
        <el-input v-model="form.category" placeholder="请输入药品分类" />
      </el-form-item>
      <el-form-item label="规格">
        <el-input v-model="form.specification" placeholder="请输入规格" />
      </el-form-item>
      <el-form-item label="药品标签">
        <el-input v-model="form.medicineTag" placeholder="请输入药品标签，如：热销" />
      </el-form-item>
      <el-form-item label="来源渠道">
        <el-select v-model="form.sourceChannel" placeholder="请选择来源渠道" style="width: 100%">
          <el-option label="总部直采" value="总部直采" />
          <el-option label="品牌经销" value="品牌经销" />
          <el-option label="地区分销" value="地区分销" />
        </el-select>
      </el-form-item>
      <el-form-item label="销售状态">
        <el-radio-group v-model="form.salesStatus">
          <el-radio label="在售">在售</el-radio>
          <el-radio label="停售">停售</el-radio>
        </el-radio-group>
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
      <el-form-item label="库存">
        <el-input-number v-model="form.stock" :min="0" :step="1" style="width: 100%" />
      </el-form-item>
      <el-form-item label="销量">
        <el-input-number v-model="form.sales" :min="0" :step="1" style="width: 100%" />
      </el-form-item>
      <el-form-item label="厂家">
        <el-input v-model="form.manufacturer" placeholder="请输入厂家名称" />
      </el-form-item>
      <el-form-item label="OTC">
        <el-switch v-model="form.otc" />
      </el-form-item>
    </el-form>
  </dialog-wrapper>

</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { Medicine } from '@/types'
import DialogWrapper from "@/components/dialog-wrapper.vue";

type MedicineFormPayload = Omit<Medicine, 'id'>

const props = withDefaults(
  defineProps<{
    initialData?: Medicine
    onSubmit?: (payload: MedicineFormPayload) => void
    onClose?: () => void
  }>(),
  {
    initialData: undefined,
    onSubmit: undefined,
    onClose: undefined,
  },
)

const form = reactive<MedicineFormPayload>({
  storeName: props.initialData?.storeName || '',
  name: props.initialData?.name || '',
  category: props.initialData?.category || '',
  specification: props.initialData?.specification || '',
  costPrice: props.initialData?.costPrice || 0,
  salePrice: props.initialData?.salePrice || 0,
  memberPrice: props.initialData?.memberPrice || 0,
  salesStatus: props.initialData?.salesStatus || '在售',
  medicineTag: props.initialData?.medicineTag || '',
  sourceChannel: props.initialData?.sourceChannel || '总部直采',
  stock: props.initialData?.stock || 0,
  sales: props.initialData?.sales || 0,
  manufacturer: props.initialData?.manufacturer || '',
  otc: props.initialData?.otc ?? true,
})

const emitClose = () => {
  props.onClose?.()
}

const emitSubmit = () => {
  props.onSubmit?.({ ...form })
  props.onClose?.()
}
</script>

<style scoped lang="scss"></style>
