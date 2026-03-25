<template>
  <div class="permission-management">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <h2>权限管理</h2>
          <el-button type="primary" @click="handleAddPermissionGroup" plain>
            <el-icon><Plus /></el-icon> 新增权限组
          </el-button>
        </div>
      </template>
      
      <el-table :data="permissionGroups" style="width: 100%" :height="tableHeight">
        <el-table-column prop="id" label="权限组ID" width="80" />
        <el-table-column prop="name" label="权限组名称" />
        <el-table-column prop="description" label="权限组描述" />
        <el-table-column label="包含权限" width="300">
          <template #default="scope">
            <el-tag v-for="permission in scope.row.permissions" :key="permission" size="small" class="permission-tag">
              {{ formatPermission(permission) }}
            </el-tag>
          </template>
        </el-table-column>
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
            <el-button type="primary" size="small" @click="handleEditPermissionGroup(scope.row)" plain>
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button type="danger" size="small" @click="handleDeletePermissionGroup(scope.row)" plain>
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as permissionApi from '@/mock/api'
import { openModal } from '@/utils/utils'
import PermissionGroupFormModal from './components/permission-group-form-modal.vue'
import type { PermissionGroup } from '@/types'

const permissionGroups = ref<PermissionGroup[]>([])
const editingPermissionGroup = ref<PermissionGroup | null>(null)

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

// 格式化权限名称
const formatPermission = (permission: string) => {
  const permissionMap: Record<string, string> = {
    'dashboard:view': '数据概览 - 查看',
    'products:view': '商品管理 - 查看',
    'products:edit': '商品管理 - 编辑',
    'stores:view': '门店管理 - 查看',
    'stores:edit': '门店管理 - 编辑',
    'orders:view': '订单管理 - 查看',
    'orders:edit': '订单管理 - 编辑',
    'users:view': '用户管理 - 查看',
    'users:edit': '用户管理 - 编辑',
    'inventory:view': '库存预警 - 查看',
    'pricing:view': '调价策略 - 查看',
    'pricing:edit': '调价策略 - 编辑',
    'promotions:view': '促销管理 - 查看',
    'promotions:edit': '促销管理 - 编辑'
  }
  return permissionMap[permission] || permission
}

// 获取权限组列表
const getPermissionGroups = async () => {
  try {
    permissionGroups.value = await permissionApi.getPermissionGroups()
  } catch (error) {
    ElMessage.error('获取权限组列表失败')
  }
}

// 新增权限组
const handleAddPermissionGroup = () => {
  editingPermissionGroup.value = null
  openModal({
    title: '新增权限组',
    width: '600px',
    component: PermissionGroupFormModal,
    componentProps: {
      allPermissions,
      onSubmit: handleSavePermissionGroup,
      onClose: () => {}
    }
  })
}

// 编辑权限组
const handleEditPermissionGroup = (group: PermissionGroup) => {
  editingPermissionGroup.value = group
  openModal({
    title: '编辑权限组',
    width: '600px',
    component: PermissionGroupFormModal,
    componentProps: {
      name: group.name,
      description: group.description,
      permissions: group.permissions,
      allPermissions,
      onSubmit: handleSavePermissionGroup,
      onClose: () => {}
    }
  })
}

// 保存权限组
const handleSavePermissionGroup = async (data: { name: string; description: string; permissions: string[] }) => {
  try {
    if (editingPermissionGroup.value) {
      // 更新权限组
      await permissionApi.updatePermissionGroup(
        editingPermissionGroup.value.id,
        data.name,
        data.description,
        data.permissions
      )
      ElMessage.success('权限组更新成功')
    } else {
      // 创建权限组
      await permissionApi.createPermissionGroup(
        data.name,
        data.description,
        data.permissions
      )
      ElMessage.success('权限组创建成功')
    }
    getPermissionGroups()
  } catch (error: any) {
    ElMessage.error(error.message || '操作失败')
  }
}

// 删除权限组
const handleDeletePermissionGroup = async (group: PermissionGroup) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除权限组「${group.name}」吗？`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    await permissionApi.deletePermissionGroup(group.id)
    ElMessage.success('权限组删除成功')
    getPermissionGroups()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

// 初始化
onMounted(() => {
  getPermissionGroups()
})
</script>

<style scoped lang="scss">
.permission-management {
  padding: 16px;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    
    h2 {
      font-size: 20px;
      font-weight: 600;
      margin: 0;
    }
  }
  
  .el-checkbox {
    display: block;
    margin-bottom: 12px;
  }
  
  .permission-tag {
    margin-right: 8px;
    margin-bottom: 8px;
  }
  
  .dialog-footer {
    display: flex;
    justify-content: flex-end;
  }
}
</style>