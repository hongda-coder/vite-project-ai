<template>
  <div class="address-container">
    <h3 class="page-title">地址管理</h3>
    
    <el-card>
      <div class="address-actions">
        <el-button type="primary" @click="openAddAddressModal">
          <el-icon><Plus /></el-icon>
          添加地址
        </el-button>
      </div>
      
      <div v-if="userAddresses.length === 0" class="empty-address">
        <el-empty description="暂无地址" />
      </div>
      
      <div v-else class="address-list">
        <el-card
          v-for="address in userAddresses"
          :key="address.id"
          class="address-card"
          :class="{ 'default-address': address.isDefault }"
        >
          <div class="address-header">
            <div class="address-name-phone">
              <span class="address-name">{{ address.name }}</span>
              <span class="address-phone">{{ address.phone }}</span>
            </div>
            <div class="address-actions">
              <el-button
                type="text"
                size="small"
                @click="openEditAddressModal(address)"
              >
                编辑
              </el-button>
              <el-button
                type="text"
                size="small"
                @click="deleteAddress(address.id)"
                style="color: #f56c6c"
              >
                删除
              </el-button>
            </div>
          </div>
          
          <div class="address-detail">
            {{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}
          </div>
          
          <div class="address-footer">
            <el-checkbox
              v-model="address.isDefault"
              @change="setDefaultAddress(address.id)"
              :disabled="address.isDefault"
            >
              默认地址
            </el-checkbox>
            <div class="address-time">
              添加时间：{{ address.createdAt }}
            </div>
          </div>
        </el-card>
      </div>
    </el-card>
    
    <!-- 地址编辑模态框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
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
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveAddress">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { getUsers } from '@/mock/api'
import type { User, UserAddress } from '@/types'

const userList = ref<User[]>([])
const dialogVisible = ref(false)
const dialogTitle = ref('添加地址')
const addressFormRef = ref()

const addressForm = reactive({
  id: 0,
  userId: 0,
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  isDefault: false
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

// 假设当前用户是第一个用户（实际项目中应该从登录状态获取）
const currentUserId = ref(1)

const userAddresses = computed(() => {
  const user = userList.value.find(u => u.id === currentUserId.value)
  return user?.addresses || []
})

const loadUsers = async () => {
  userList.value = await getUsers()
}

const openAddAddressModal = () => {
  dialogTitle.value = '添加地址'
  Object.assign(addressForm, {
    id: 0,
    userId: currentUserId.value,
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
    isDefault: false
  })
  dialogVisible.value = true
}

const openEditAddressModal = (address: UserAddress) => {
  dialogTitle.value = '编辑地址'
  Object.assign(addressForm, address)
  dialogVisible.value = true
}

const saveAddress = async () => {
  const valid = await addressFormRef.value.validate().catch(() => false)
  if (!valid) return

  const user = userList.value.find(u => u.id === currentUserId.value)
  if (!user) return

  if (!user.addresses) {
    user.addresses = []
  }

  if (addressForm.id === 0) {
    // 添加新地址
    const newAddress: UserAddress = {
      ...addressForm,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    user.addresses.push(newAddress)
  } else {
    // 编辑现有地址
    const index = user.addresses.findIndex(a => a.id === addressForm.id)
    if (index !== -1) {
      const existingAddress = user.addresses[index]
      user.addresses[index] = { 
        ...addressForm,
        createdAt: existingAddress.createdAt // 保留原有的创建时间
      }
    }
  }

  // 如果设置为默认地址，其他地址设为非默认
  if (addressForm.isDefault) {
    user.addresses.forEach(addr => {
      if (addr.id !== addressForm.id) {
        addr.isDefault = false
      }
    })
  }

  ElMessage.success('保存成功')
  dialogVisible.value = false
}

const setDefaultAddress = (addressId: number) => {
  const user = userList.value.find(u => u.id === currentUserId.value)
  if (!user || !user.addresses) return

  user.addresses.forEach(addr => {
    addr.isDefault = addr.id === addressId
  })
  ElMessage.success('设置默认地址成功')
}

const deleteAddress = async (addressId: number) => {
  try {
    await ElMessageBox.confirm('确定要删除这个地址吗？', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    const user = userList.value.find(u => u.id === currentUserId.value)
    if (!user || !user.addresses) return

    const index = user.addresses.findIndex(a => a.id === addressId)
    if (index !== -1) {
      user.addresses.splice(index, 1)
      ElMessage.success('删除成功')
    }
  } catch (error) {
    // 取消删除
  }
}

onMounted(() => {
  loadUsers()
})
</script>

<style scoped lang="scss">
.address-container {
  padding: 20px;
}

.page-title {
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: bold;
}

.address-actions {
  margin-bottom: 20px;
}

.empty-address {
  padding: 40px 0;
  text-align: center;
}

.address-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.address-card {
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

.address-detail {
  margin-bottom: 15px;
  line-height: 1.5;
  color: #606266;
}

.address-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #f0f0f0;

  .address-time {
    font-size: 12px;
    color: #909399;
  }
}
</style>
