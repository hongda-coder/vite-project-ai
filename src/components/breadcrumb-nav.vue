<template>
  <div class="breadcrumb-nav">
    <div class="tab-row">
      <el-tag
        v-for="item in visitedTabs"
        :key="item.path"
        class="tab-item"
        :effect="route.path === item.path ? 'dark' : 'plain'"
        :closable="item.path !== '/dashboard'"
        :disable-transitions="true"
        @click="goTo(item.path)"
        @close="closeTab(item.path)"
      >
        {{ item.title }}
      </el-tag>
    </div>
    <div class="breadcrumb-row">
      <div class="actions">
        <el-dropdown @command="handleTabCommand" size="small">
          <el-button size="small">
            更多
            <el-icon class="el-icon--right"><ArrowDown /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="closeOthers">关闭其他</el-dropdown-item>
              <el-dropdown-item command="closeAll">关闭全部</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowDown } from '@element-plus/icons-vue'

interface VisitedTab {
  path: string
  title: string
}

const route = useRoute()
const router = useRouter()
const visitedTabs = ref<VisitedTab[]>([])

const getTitle = () => (route.meta.title as string) || '未命名页面'

const currentTitle = computed(() => getTitle())

const ensureTab = () => {
  const path = route.path
  const target = visitedTabs.value.find((item) => item.path === path)
  if (target) {
    target.title = getTitle()
    return
  }
  visitedTabs.value.push({ path, title: getTitle() })
}

const goTo = (path: string) => {
  if (path === route.path) return
  router.push(path)
}

const closeTab = (path: string) => {
  if (path === '/dashboard') return
  const index = visitedTabs.value.findIndex((item) => item.path === path)
  if (index === -1) return

  const isCurrent = route.path === path
  visitedTabs.value.splice(index, 1)

  if (visitedTabs.value.length === 0) {
    router.push('/dashboard')
    return
  }

  if (isCurrent) {
    const fallback = visitedTabs.value[index - 1] || visitedTabs.value[0]
    router.push(fallback.path)
  }
}

const closeOthers = () => {
  const current = visitedTabs.value.find((item) => item.path === route.path)
  const home = visitedTabs.value.find((item) => item.path === '/dashboard')
  const nextTabs: VisitedTab[] = []

  if (home) nextTabs.push(home)
  if (current && current.path !== '/dashboard') nextTabs.push(current)

  visitedTabs.value = nextTabs
}

const closeAll = () => {
  visitedTabs.value = [{ path: '/dashboard', title: '数据概览' }]
  if (route.path !== '/dashboard') {
    router.push('/dashboard')
  }
}

const refreshCurrent = async () => {
  const fullPath = route.fullPath
  await router.replace('/dashboard')
  await router.replace(fullPath)
}

const handleTabCommand = (command: string) => {
  if (command === 'closeOthers') closeOthers()
  if (command === 'closeAll') closeAll()
}

watch(
  () => route.path,
  () => ensureTab(),
  { immediate: true },
)
</script>

<style scoped lang="scss">
.breadcrumb-nav {
  width: 100%;
  display: flex;
  justify-content: space-between;
  .breadcrumb-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .tab-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 2px;
  }

  .tab-item {
    cursor: pointer;
    user-select: none;
  }
}
</style>
