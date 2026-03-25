<template>
  <div class="admin-layout" :class="{ 'sidebar-collapsed': isCollapsed }">
    <aside class="sidebar" :class="{ collapsed: isCollapsed }">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapsed"
        class="el-menu-vertical-demo"
        @select="handleMenuSelect"
        @open="handleMenuOpen"
        @close="handleMenuClose"
      >
        <template v-for="item in menuItems" :key="item.path">
          <!-- 有子菜单的菜单项 -->
          <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.path">
            <template #title>
              <span>{{ item.meta?.title }}</span>
            </template>
            <el-menu-item
              v-for="child in item.children"
              :key="child.path"
              :index="`${item.path}/${child.path}`"
            >
              <span>{{ child.meta?.title }}</span>
            </el-menu-item>
          </el-sub-menu>
          <!-- 无子菜单的菜单项 -->
          <el-menu-item v-else :index="item.path">
            <span>{{ item.meta?.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>
    <div class="router-info">
      <header class="header">
        <BreadcrumbNav />
      </header>
      <main class="content">
        <section class="page">
          <RouterView />
        </section>
      </main>
    </div>
    <button class="toggle-btn" @click="toggleSidebar">
      <el-icon v-if="isCollapsed">
        <ArrowRightBold />
      </el-icon>
      <el-icon v-else>
        <ArrowLeftBold />
      </el-icon>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { ref, computed, onMounted } from 'vue'
import { ArrowLeftBold, ArrowRightBold } from '@element-plus/icons-vue'
import BreadcrumbNav from '../components/breadcrumb-nav.vue'
import router from '../router'
import { useUserStore } from '../stores/user'

const route = useRoute()
const routerInstance = useRouter()
const isCollapsed = ref(false)
const openMenus = ref<string[]>([])
const userStore = useUserStore()

// 从路由配置中生成菜单数据
const menuItems = computed(() => {
  // 获取主路由下的子路由（即左侧菜单）
  const mainRoute = router.options.routes.find(route => route.path === '/')
  return mainRoute?.children?.filter(item => {
    // 检查菜单项是否需要权限
    if (item.meta?.permission) {
      return userStore.hasPermission(item.meta.permission as string)
    }
    // 没有权限要求的菜单项默认显示
    return true
  }).map(item => ({
    ...item,
    // 过滤子菜单项
    children: item.children?.filter(child => {
      if (child.meta?.permission) {
        return userStore.hasPermission(child.meta.permission as string)
      }
      return true
    })
  })) || []
})

// 计算当前激活的菜单
const activeMenu = computed(() => {
  const path = route.path
  // 对于子菜单，返回完整路径
  if (path.includes('/')) {
    return path
  }
  return path
})

// 处理菜单选择
const handleMenuSelect = (key: string, keyPath: string[]) => {
  // 确保路径以'/'开头
  console.log(keyPath)
  const path = key.startsWith('/') ? key : `/${key}`
  routerInstance.push(path)
}

// 处理菜单展开
const handleMenuOpen = (key: string, keyPath: string[]) => {
  // 保存展开的菜单
  openMenus.value = keyPath
}

// 处理菜单收起
const handleMenuClose = (key: string, keyPath: string[]) => {
  // 更新展开的菜单
  openMenus.value = keyPath
}

// 切换侧边栏展开/收起
const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}

// 初始化时设置展开的菜单
onMounted(() => {
  // 根据当前路由设置展开的菜单
  const path = route.path
  if (path.includes('/')) {
    const parts = path.split('/')
    if (parts.length > 2) {
      // 对于子菜单，展开父菜单
      const parentPath = `/${parts[1]}`
      openMenus.value = [parentPath]
    }
  }
})
</script>

<style scoped lang="scss">

.admin-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
  position: relative;
  
  .sidebar {
    width: 240px;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
    background: #fff;
    color: #333;
    box-shadow: 1px 0 0 rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    // 覆盖Element Plus菜单样式
    :deep(.el-menu-vertical-demo) {
      background: #fff;
      border-right: none;
      height: 100%;
      
      .el-menu-item {
        height: 48px;
        line-height: 48px;
        margin-bottom: 4px;
        border-radius: 8px;
        
        &:hover,
        &.is-active {
          background-color: #f3f4f8;
        }
      }
      
      .el-sub-menu {
        margin-bottom: 4px;
        
        .el-sub-menu__title {
          height: 48px;
          line-height: 48px;
          border-radius: 8px;
          
          &:hover {
            background-color: #f3f4f8;
          }
        }
        
        .el-menu-item {
          margin-bottom: 0;
          padding-left: 48px !important;
        }
      }
    }
    
    &.collapsed {
      width: 64px;
      min-width: 64px;
      overflow: hidden;
      
      :deep(.el-menu-vertical-demo) {
        .el-menu-item,
        .el-sub-menu__title {
          text-align: center;
          padding: 0;
        }
        
        .el-sub-menu .el-menu-item {
          padding: 0 !important;
        }
      }
    }
  }
  
  .router-info {
    flex: 1;
    min-width: calc(100% - 240px);
    transition: all 0.3s ease;
    
    .header {
      background: #fff;
      padding: 12px 16px;
      border: 1px solid #e5eaf3;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .content {
      height: calc(100% - 52px);
      min-width: 0;
      padding: 8px 10px;
      .page {
        height: 100%;
      }
    }
  }
  
  // 当侧边栏收起时，调整内容区域宽度
  &.sidebar-collapsed {
    .router-info {
      min-width: calc(100% - 64px);
    }
  }
  
  .toggle-btn {
    position: absolute;
    top: 50%;
    left: 230px;
    transform: translateY(-50%);
    background: #fff;
    border: 1px solid #e5eaf3;
    color: #666;
    font-size: 16px;
    cursor: pointer;
    padding: 8px 6px;
    border-radius: 4px;
    transition: all 0.2s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    
    &:hover {
      background: #f5f7fa;
      transform: translateY(-50%) scale(1.05);
    }
    
    // 当侧边栏收起时，调整按钮位置
    .sidebar.collapsed + & {
      left: 54px;
    }
  }
  
}

// 响应式布局
@media screen and (max-width: 768px) {
  .admin-layout {
    .sidebar {
      position: fixed;
      z-index: 1000;
      left: 0;
      top: 0;
      height: 100vh;
      box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
      
      &.collapsed {
        left: -240px;
        width: 240px;
      }
    }
    
    .router-info {
      min-width: 100%;
    }
    
    .toggle-btn {
      position: fixed;
      z-index: 999;
      left: 230px;
      top: 50%;
      
      .sidebar.collapsed + & {
        left: 10px;
      }
    }
  }
}

</style>