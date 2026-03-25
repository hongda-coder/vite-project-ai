<template>
  <div class="user-management-container">
    <div class="page-head">
      <h3 class="page-title">用户管理</h3>
    </div>
    
    <div class="table-container">
      <el-table :data="paginatedList" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" min-width="70" />
        <el-table-column prop="name" label="姓名" min-width="110" />
        <el-table-column prop="phone" label="手机号" min-width="140" />
        <el-table-column prop="level" label="会员等级" min-width="120" />
        <el-table-column label="累计消费" min-width="120">
          <template #default="scope">¥{{ scope.row.totalConsumption.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="地址数量" min-width="100">
          <template #default="scope">{{ scope.row.addresses?.length || 0 }}</template>
        </el-table-column>
        <el-table-column label="角色" min-width="120">
          <template #default="scope">
            <el-tag size="small">{{ scope.row.role || '普通用户' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="registeredAt" label="注册时间" min-width="130" />
        <el-table-column label="操作" min-width="200" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewUserAddresses(scope.row)" plain>
              查看地址
            </el-button>
            <el-button type="success" size="small" @click="assignRole(scope.row)" plain>
              分配角色
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="list.length"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        prev-text="上一页"
        next-text="下一页"
        jumper-text="前往"
        size-text="条/页"
      />
    </div>
    
    <!-- 地址详情对话框 -->
    <el-dialog
      v-model="addressDialogVisible"
      :title="`${currentUser?.name}的地址`"
      width="600px"
    >
      <div v-if="currentUser?.addresses && currentUser.addresses.length > 0">
        <el-card
          v-for="address in currentUser.addresses"
          :key="address.id"
          class="address-card"
          :class="{ 'default-address': address.isDefault }"
        >
          <div class="address-header">
            <div class="address-name-phone">
              <span class="address-name">{{ address.name }}</span>
              <span class="address-phone">{{ address.phone }}</span>
            </div>
            <div v-if="address.isDefault" class="default-tag">默认</div>
          </div>
          <div class="address-detail">
            {{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}
          </div>
          <div class="address-time">
            添加时间：{{ address.createdAt }}
          </div>
        </el-card>
      </div>
      <div v-else class="empty-address">
        <el-empty description="暂无地址" />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="addressDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { getUsers, getRoles } from '@/mock/api'
import { openModal } from '@/utils/utils'
import { ElMessage } from 'element-plus'
import RoleAssignmentModal from './components/role-assignment-modal.vue'
import type { User, Role } from '@/types'

const list = ref<User[]>([])
const roles = ref<Role[]>([])
const addressDialogVisible = ref(false)
const currentUser = ref<User | null>(null)

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)

const paginatedList = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return list.value.slice(start, end)
})

const handleSizeChange = (size: number) => {
  pageSize.value = size
  currentPage.value = 1
}

const handleCurrentChange = (current: number) => {
  currentPage.value = current
}

onMounted(async () => {
  list.value = await getUsers()
  roles.value = await getRoles()
})

const viewUserAddresses = (user: User) => {
  currentUser.value = user
  addressDialogVisible.value = true
}

const assignRole = (user: User) => {
  currentUser.value = user
  openModal({
    title: `为 ${user.name} 分配角色`,
    width: '500px',
    component: RoleAssignmentModal,
    componentProps: {
      username: user.name,
      roleId: user.roleId || 2, // 默认角色
      roles: roles.value,
      onSubmit: handleRoleAssignment,
      onClose: () => {}
    }
  })
}

const handleRoleAssignment = async (roleId: number) => {
  if (!currentUser.value) return
  
  try {
    // 这里应该调用API更新用户角色
    // 由于是mock数据，直接修改本地数据
    const userIndex = list.value.findIndex(u => u.id === currentUser.value?.id)
    if (userIndex !== -1) {
      list.value[userIndex] = {
        ...list.value[userIndex],
        roleId
      }
      ElMessage.success('角色分配成功')
    }
  } catch (error) {
    ElMessage.error('角色分配失败')
  }
}
</script>

<style scoped lang="scss">
.user-management-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
  
  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    
    .page-title {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
    }
  }
  
  .table-container {
    flex: 1;
    overflow: auto;
  }
}

.address-card {
  margin-bottom: 15px;
  border: 1px solid #e4e7ed;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  }

  &.default-address {
    border-color: #409eff;
    box-shadow: 0 0 0 1px #409eff inset;
  }
}

.address-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.address-name-phone {
  display: flex;
  gap: 20px;

  .address-name {
    font-weight: bold;
  }
}

.default-tag {
  background-color: #409eff;
  color: white;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
}

.address-detail {
  margin-bottom: 10px;
  line-height: 1.5;
  color: #606266;
}

.address-time {
  font-size: 12px;
  color: #909399;
}

.empty-address {
  padding: 40px 0;
  text-align: center;
}

.pagination-container {
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: center;
  height: 40px;
}
</style>
