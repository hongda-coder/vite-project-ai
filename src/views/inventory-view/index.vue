<template>
  <div>
    <h3 class="page-title">库存预警</h3>
    <p class="hint">库存低于 {{ threshold }} 的药品将显示在下方列表。</p>

    <el-table :data="warningList" stripe style="width: 100%">
      <el-table-column prop="name" label="药品名称" min-width="180" />
      <el-table-column prop="category" label="分类" min-width="120" />
      <el-table-column label="当前库存" min-width="100">
        <template #default="scope">
          <el-text class="stock-low" type="danger">{{ scope.row.stock }}</el-text>
        </template>
      </el-table-column>
      <el-table-column prop="manufacturer" label="生产厂家" min-width="180" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getMedicines } from '../../mock/api'
import type { Medicine } from '../../types'

const threshold = 50
const list = ref<Medicine[]>([])

const warningList = computed(() => list.value.filter((item) => item.stock < threshold))

onMounted(async () => {
  list.value = await getMedicines()
})
</script>

<style scoped lang="scss"></style>
