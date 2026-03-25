<template>
  <div class="role-management">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <h2>角色管理</h2>
          <el-button type="primary" @click="handleAddRole" plain>
            <el-icon><Plus /></el-icon> 新增角色
          </el-button>
        </div>
      </template>
      
      <el-table :data="roles" style="width: 100%" :height="tableHeight">
        <el-table-column prop="id" label="角色ID" width="80" />
        <el-table-column prop="name" label="角色名称" />
        <el-table-column prop="description" label="角色描述" />
        <el-table-column prop="createdAt" label="创建时间" width="180">
          <template #default="scope">
            {{ formatDate(scope.row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" width="180">
          <template #default="scope">
            {{ formatDate(scope.row.updatedAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="handleEditRole(scope.row)" plain>
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button type="danger" size="small" @click="handleDeleteRole(scope.row)" plain>
              <el-icon><Delete /></el-icon> 删除
            </el-button>
            <el-button type="success" size="small" @click="handleEditPermissions(scope.row)" plain>
              <el-icon><Key /></el-icon> 权限
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Plus, Edit, Delete, Key } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as roleApi from '@/mock/api'
import { openModal } from '@/utils/utils'
import RoleFormModal from './components/role-form-modal.vue'
import RolePermissionsModal from './components/role-permissions-modal.vue'
import type { Role } from '@/types'

const roles = ref<Role[]>([])
const editingRole = ref<Role | null>(null)

// 所有权限列表
const allPermissions = [
  'dashboard:view',
  'products:view',
  'products:edit',
  'stores:view',
  'stores:edit',
  'orders:view',
  'orders:edit',
  'users:view',
  'users:edit',
  'inventory:view',
  'pricing:view',
  'pricing:edit',
  'promotions:view',
  'promotions:edit'
]

// 表格高度
const tableHeight = computed(() => {
  return window.innerHeight - 320 + 'px'
})

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString()
}

// 获取角色列表
const getRoles = async () => {
  try {
    roles.value = await roleApi.getRoles()
  } catch (error) {
    ElMessage.error('获取角色列表失败')
  }
}

// 新增角色
const handleAddRole = () => {
  editingRole.value = null
  openModal({
    title: '新增角色',
    width: '500px',
    component: RoleFormModal,
    componentProps: {
      onSubmit: handleSaveRole,
      onClose: () => {}
    }
  })
}

// 编辑角色
const handleEditRole = (role: Role) => {
  editingRole.value = role
  openModal({
    title: '编辑角色',
    width: '500px',
    component: RoleFormModal,
    componentProps: {
      name: role.name,
      description: role.description,
      onSubmit: handleSaveRole,
      onClose: () => {}
    }
  })
}

// 保存角色
const handleSaveRole = async (data: { name: string; description: string }) => {
  try {
    if (editingRole.value) {
      // 更新角色
      await roleApi.updateRole(
        editingRole.value.id,
        data.name,
        data.description
      )
      ElMessage.success('角色更新成功')
    } else {
      // 创建角色
      await roleApi.createRole(
        data.name,
        data.description
      )
      ElMessage.success('角色创建成功')
    }
    getRoles()
  } catch (error: any) {
    ElMessage.error(error.message || '操作失败')
  }
}

// 删除角色
const handleDeleteRole = async (role: Role) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除角色「${role.name}」吗？`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    await roleApi.deleteRole(role.id)
    ElMessage.success('角色删除成功')
    getRoles()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

// 编辑角色权限
const handleEditPermissions = async (role: Role) => {
  editingRole.value = role
  try {
    const rolePerms = await roleApi.getRolePermissions(role.id)
    const permissions = rolePerms.map(rp => rp.permission)
    openModal({
      title: '编辑角色权限',
      width: '600px',
      component: RolePermissionsModal,
      componentProps: {
        permissions,
        allPermissions,
        onSubmit: handleSavePermissions,
        onClose: () => {}
      }
    })
  } catch (error) {
    ElMessage.error('获取角色权限失败')
  }
}

// 保存角色权限
const handleSavePermissions = async (permissions: string[]) => {
  if (!editingRole.value) return
  
  try {
    await roleApi.updateRolePermissions(editingRole.value.id, permissions)
    ElMessage.success('权限更新成功')
  } catch (error) {
    ElMessage.error('权限更新失败')
  }
}

// 初始化
onMounted(() => {
  getRoles()
})
</script>

<style scoped lang="scss">
.role-management {
  padding: 16px;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    
    h2 {
      font-size: 18px;
      font-weight: 600;
      margin: 0;
    }
  }
}
</style>