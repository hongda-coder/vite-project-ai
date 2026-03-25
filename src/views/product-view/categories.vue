<template>
  <div class="product-categories">
    <div class="page-head">
      <h3 class="page-title">商品目录</h3>
      <div class="actions">
        <el-input v-model="keyword" class="input" placeholder="按分类名称搜索" clearable />
        <el-button type="primary" @click="openCreateDialog">新增一级分类</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table
        :data="treeData"
        border
        stripe
        style="width: 100%"
        row-key="id"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      >
        <el-table-column prop="id" label="ID" min-width="70" />
        <el-table-column prop="name" label="分类名称" min-width="200">
          <template #default="scope">
            <span :style="{ paddingLeft: (scope.row.level - 1) * 20 + 'px' }">
              {{ scope.row.name }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="level" label="分类等级" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.level === 1 ? 'primary' : scope.row.level === 2 ? 'success' : 'warning'">
              {{ scope.row.level === 1 ? '一级' : scope.row.level === 2 ? '二级' : '三级' }}分类
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="productCount" label="商品数量" min-width="100" />
        <el-table-column prop="sort" label="排序" min-width="80" />
        <el-table-column label="状态" min-width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '启用' ? 'success' : 'warning'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="200" fixed="right">
          <template #default="scope">
            <el-button
              v-if="scope.row.level < 3"
              link
              type="primary"
              @click="openCreateChildDialog(scope.row)"
            >
              新增子类
            </el-button>
            <el-button link type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" @click="removeCategory(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 新增/编辑分类对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="400px"
    >
      <el-form
        :model="categoryForm"
        :rules="rules"
        ref="categoryFormRef"
        label-width="80px"
      >
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="categoryForm.name" placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item v-if="categoryForm.parentId !== 0" label="父分类" prop="parentId">
          <el-select v-model="categoryForm.parentId" disabled>
            <el-option
              v-for="category in list"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="categoryForm.sort" :min="1" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="categoryForm.status">
            <el-option label="启用" value="启用" />
            <el-option label="禁用" value="禁用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveCategory">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, ElForm } from 'element-plus'

interface Category {
  id: number
  name: string
  parentId: number
  level: number
  sort: number
  status: '启用' | '禁用'
  createdAt: string
  productCount: number
  children?: Category[]
  hasChildren?: boolean
}

const list = ref<Category[]>([])
const keyword = ref('')
const dialogVisible = ref(false)
const dialogTitle = ref('新增分类')
const categoryFormRef = ref<InstanceType<typeof ElForm>>()

const categoryForm = reactive({
  id: 0,
  name: '',
  parentId: 0,
  level: 1,
  sort: 1,
  status: '启用' as '启用' | '禁用'
})

const rules = {
  name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { min: 1, max: 50, message: '分类名称长度在 1 到 50 个字符', trigger: 'blur' }
  ],
  sort: [
    { required: true, message: '请输入排序值', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 构建树形数据
const treeData = computed(() => {
  const data = [...list.value]
  const map = new Map<number, Category>()
  const roots: Category[] = []
  
  // 构建ID到节点的映射
  data.forEach(item => {
    item.children = []
    item.hasChildren = false
    map.set(item.id, item)
  })
  
  // 构建树结构
  data.forEach(item => {
    if (item.parentId === 0) {
      roots.push(item)
    } else {
      const parent = map.get(item.parentId)
      if (parent) {
        parent.children!.push(item)
        parent.hasChildren = true
      }
    }
  })
  
  return roots
})

const openCreateDialog = () => {
  dialogTitle.value = '新增一级分类'
  Object.assign(categoryForm, {
    id: 0,
    name: '',
    parentId: 0,
    level: 1,
    sort: 1,
    status: '启用'
  })
  dialogVisible.value = true
}

const openCreateChildDialog = (parent: Category) => {
  dialogTitle.value = `新增${parent.level === 1 ? '二级' : '三级'}分类`
  Object.assign(categoryForm, {
    id: 0,
    name: '',
    parentId: parent.id,
    level: parent.level + 1,
    sort: 1,
    status: '启用'
  })
  dialogVisible.value = true
}

const openEditDialog = (row: Category) => {
  dialogTitle.value = '编辑分类'
  Object.assign(categoryForm, row)
  dialogVisible.value = true
}

const saveCategory = async () => {
  const valid = await categoryFormRef.value?.validate().catch(() => false)
  if (!valid) return

  if (categoryForm.id === 0) {
    // 新增分类
    const newCategory: Category = {
      ...categoryForm,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      productCount: 0
    }
    list.value.push(newCategory)
    ElMessage.success('分类新增成功')
  } else {
    // 编辑分类
    const index = list.value.findIndex(item => item.id === categoryForm.id)
    if (index !== -1) {
      list.value[index] = {
        ...list.value[index],
        ...categoryForm
      }
      ElMessage.success('分类编辑成功')
    }
  }
  
  dialogVisible.value = false
}

const removeCategory = async (row: Category) => {
  // 检查是否有子分类
  const hasChildren = list.value.some(item => item.parentId === row.id)
  if (hasChildren) {
    ElMessage.warning('该分类下有子分类，无法删除')
    return
  }
  
  await ElMessageBox.confirm(`确认删除分类「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  
  list.value = list.value.filter(item => item.id !== row.id)
  ElMessage.success('删除成功')
}

onMounted(() => {
  // 模拟数据
  list.value = [
    {
      id: 1,
      name: '电子产品',
      parentId: 0,
      level: 1,
      sort: 1,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 156
    },
    {
      id: 2,
      name: '手机',
      parentId: 1,
      level: 2,
      sort: 1,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 89
    },
    {
      id: 3,
      name: '笔记本电脑',
      parentId: 1,
      level: 2,
      sort: 2,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 67
    },
    {
      id: 4,
      name: '苹果手机',
      parentId: 2,
      level: 3,
      sort: 1,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 45
    },
    {
      id: 5,
      name: '安卓手机',
      parentId: 2,
      level: 3,
      sort: 2,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 44
    },
    {
      id: 6,
      name: '服装',
      parentId: 0,
      level: 1,
      sort: 2,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 234
    },
    {
      id: 7,
      name: '男装',
      parentId: 6,
      level: 2,
      sort: 1,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 120
    },
    {
      id: 8,
      name: '女装',
      parentId: 6,
      level: 2,
      sort: 2,
      status: '启用',
      createdAt: new Date().toISOString(),
      productCount: 114
    }
  ]
})
</script>

<style scoped lang="scss">
.product-categories {
  height: 100%;
  display: flex;
  flex-direction: column;
  
  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 16px;
    
    .page-title {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
    }
    
    .actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .input {
      width: 280px;
    }
  }
  
  .table-container {
    flex: 1;
    overflow: auto;
  }
}

.pagination-container {
  border-top: 1px solid #e4e7ed;
  display: flex;
  justify-content: center;
  height: 40px;
}
</style>