<template>
  <div>
    <h3 class="page-title">用户管理</h3>

    <el-table :data="list" stripe style="width: 100%">
      <el-table-column prop="id" label="ID" min-width="70" />
      <el-table-column prop="name" label="姓名" min-width="110" />
      <el-table-column prop="phone" label="手机号" min-width="140" />
      <el-table-column prop="level" label="会员等级" min-width="120" />
      <el-table-column label="累计消费" min-width="120">
        <template #default="scope">¥{{ scope.row.totalConsumption.toFixed(2) }}</template>
      </el-table-column>
      <el-table-column prop="registeredAt" label="注册时间" min-width="130" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getUsers } from '../../mock/api'
import type { User } from '../../types'

const list = ref<User[]>([])

onMounted(async () => {
  list.value = await getUsers()
})
</script>

<style scoped lang="scss"></style>
