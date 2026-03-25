<template>
  <div class="profile-container">
    <h3 class="page-title">个人信息</h3>
    
    <el-card>
      <el-form :model="profileForm" :rules="rules" ref="profileFormRef" label-width="120px">
        <!-- 头像 -->
        <el-form-item label="头像">
          <div class="avatar-uploader">
            <el-upload
              class="avatar-uploader"
              action="#"
              :show-file-list="false"
              :on-change="handleAvatarChange"
              :before-upload="beforeAvatarUpload"
            >
              <img alt="" v-if="profileForm.avatar" :src="profileForm.avatar" class="avatar" />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
          </div>
        </el-form-item>
        
        <!-- 账号 -->
        <el-form-item label="账号">
          <el-input v-model="profileForm.username" disabled />
        </el-form-item>
        
        <!-- 昵称 -->
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="profileForm.nickname" placeholder="请输入昵称" />
        </el-form-item>
        
        <!-- 性别 -->
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="profileForm.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
            <el-radio label="其他">其他</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <!-- 地区 -->
        <el-form-item label="地区" prop="region">
          <el-input v-model="profileForm.region" placeholder="请输入地区" />
        </el-form-item>
        
        <!-- 生日 -->
        <el-form-item label="生日" prop="birthday">
          <el-date-picker
            v-model="profileForm.birthday"
            type="date"
            placeholder="请选择生日"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        
        <!-- 绑定手机号 -->
        <el-form-item label="绑定手机号">
          <el-input v-model="profileForm.phone" disabled />
        </el-form-item>
        
        <!-- 保存按钮 -->
        <el-form-item>
          <el-button type="primary" @click="handleSave" :loading="loading">保存</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const profileFormRef = ref()
const loading = ref(false)

const profileForm = reactive({
  username: '',
  phone: '',
  nickname: '',
  gender: '',
  region: '',
  birthday: '',
  avatar: ''
})

const rules = {
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }]
}

const handleAvatarChange = (file: any) => {
  // 这里只是模拟，实际应该上传到服务器
  const reader = new FileReader()
  reader.readAsDataURL(file.raw)
  reader.onload = (e) => {
    profileForm.avatar = e.target?.result as string
  }
}

const beforeAvatarUpload = (file: any) => {
  const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isJPG) {
    ElMessage.error('只能上传 JPG/PNG 图片')
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB')
  }
  return isJPG && isLt2M
}

const handleSave = async () => {
  const valid = await profileFormRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    // 模拟保存
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 更新用户信息
    if (userStore.user) {
      userStore.setUser({
        ...userStore.user,
        nickname: profileForm.nickname,
        gender: profileForm.gender as '男' | '女' | '其他',
        region: profileForm.region,
        birthday: profileForm.birthday,
        avatar: profileForm.avatar
      })
    }
    
    ElMessage.success('保存成功')
  } catch (error: any) {
    ElMessage.error(error.message || '保存失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // 初始化表单数据
  if (userStore.user) {
    Object.assign(profileForm, userStore.user)
  }
})
</script>

<style scoped lang="scss">
.profile-container {
  padding: 20px;
}

.page-title {
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: bold;
}

.avatar-uploader {
  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }
  .avatar-uploader-icon {
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }
}
</style>
