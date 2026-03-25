<!--<template>-->
<!--  <div class="product-management">-->
<!--    <div class="product-sidebar">-->
<!--      <el-menu-->
<!--        :default-active="activeMenu"-->
<!--        class="product-menu"-->
<!--        @select="handleMenuSelect"-->
<!--      >-->
<!--        <el-menu-item index="categories">-->
<!--          <el-icon><Folder /></el-icon>-->
<!--          <span>商品目录</span>-->
<!--        </el-menu-item>-->
<!--        <el-menu-item index="library">-->
<!--          <el-icon><Collection /></el-icon>-->
<!--          <span>商品库</span>-->
<!--        </el-menu-item>-->
<!--        <el-menu-item index="store-products">-->
<!--          <el-icon><Shop /></el-icon>-->
<!--          <span>网点商品</span>-->
<!--        </el-menu-item>-->
<!--        <el-menu-item index="packages">-->
<!--          <el-icon><Box /></el-icon>-->
<!--          <span>套餐商品</span>-->
<!--        </el-menu-item>-->
<!--        <el-menu-item index="pre-sale">-->
<!--          <el-icon><Timer /></el-icon>-->
<!--          <span>预售商品</span>-->
<!--        </el-menu-item>-->
<!--        <el-menu-item index="banned">-->
<!--          <el-icon><Close /></el-icon>-->
<!--          <span>禁售商品</span>-->
<!--        </el-menu-item>-->
<!--        <el-menu-item index="tags">-->
<!--          <el-icon><Tickets /></el-icon>-->
<!--          <span>商品标签</span>-->
<!--        </el-menu-item>-->
<!--      </el-menu>-->
<!--    </div>-->
<!--    <div class="product-content">-->
<!--      <router-view v-slot="{ Component }">-->
<!--        <transition name="fade" mode="out-in">-->
<!--          <component :is="Component" />-->
<!--        </transition>-->
<!--      </router-view>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { computed, watch } from 'vue'-->
<!--import { useRoute, useRouter } from 'vue-router'-->
<!--import { Folder, Collection, Shop, Box, Timer, Close, Tickets } from '@element-plus/icons-vue'-->

<!--const route = useRoute()-->
<!--const router = useRouter()-->

<!--const activeMenu = computed(() => {-->
<!--  const path = route.path-->
<!--  const parts = path.split('/')-->
<!--  return parts[parts.length - 1] || 'categories'-->
<!--})-->

<!--const handleMenuSelect = (key: string) => {-->
<!--  router.push(`/products/${key}`)-->
<!--}-->
<!--</script>-->

<!--<style scoped lang="scss">-->
<!--.product-management {-->
<!--  display: flex;-->
<!--  height: 100%;-->
<!--  -->
<!--  .product-sidebar {-->
<!--    width: 200px;-->
<!--    border-right: 1px solid #e4e7ed;-->
<!--    background-color: #fafafa;-->
<!--    -->
<!--    .product-menu {-->
<!--      border-right: none;-->
<!--      height: 100%;-->
<!--    }-->
<!--  }-->
<!--  -->
<!--  .product-content {-->
<!--    flex: 1;-->
<!--    padding: 20px;-->
<!--    overflow: auto;-->
<!--  }-->
<!--}-->

<!--.fade-enter-active,-->
<!--.fade-leave-active {-->
<!--  transition: opacity 0.3s ease;-->
<!--}-->

<!--.fade-enter-from,-->
<!--.fade-leave-to {-->
<!--  opacity: 0;-->
<!--}-->
<!--</style>-->