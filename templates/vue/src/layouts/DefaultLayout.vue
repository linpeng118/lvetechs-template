<script setup lang="ts">
  import { useAppStore } from '@/stores/app'
  import SidebarMenu from './components/SidebarMenu.vue'
  import { menuRoutes } from './menuConfig'
  import NotificationButton from '@/components/NotificationButton/index.vue'
  const title = computed(() => import.meta.env.VITE_APP_TITLE)
  const appStore = useAppStore()
</script>

<template>
  <div class="layout" :class="{ 'sidebar-collapsed': appStore.sidebarCollapsed }">
    <!-- 顶部导航栏 (全宽) -->
    <header class="layout-header">
      <div class="header-left">
        <div class="logo">
        <h1 v-show="!appStore.sidebarCollapsed">{{title}}</h1>
        </div>
        <button class="toggle-btn" @click="appStore.toggleSidebar">
          {{ appStore.sidebarCollapsed ? '☰' : '✕' }}
        </button>
      </div>
      <div class="header-right">
        <NotificationButton />
        <button
          class="theme-btn"
          @click="appStore.setTheme(appStore.theme === 'light' ? 'dark' : 'light')"
        >
          {{ appStore.theme === 'light' ? '🌙' : '☀️' }}
        </button>
      </div>
    </header>

    <!-- 下方区域: 侧边栏 + 内容区 -->
    <div class="layout-body">
      <!-- 侧边栏 -->
      <aside class="layout-sidebar">
        <nav class="nav-menu">
          <SidebarMenu :menus="menuRoutes" :collapsed="appStore.sidebarCollapsed" />
        </nav>
      </aside>

      <!-- 内容区 (支持多级路由嵌套) -->
      <main class="layout-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <keep-alive>
              <component :is="Component" />
            </keep-alive>
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .layout {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
  }

  // ========== Header ==========
  .layout-header {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    background-color: var(--bg-color-overlay);
    border-bottom: 1px solid var(--border-color-light);
    flex-shrink: 0;
    z-index: 10;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 8px;

    h1 {
      font-size: 18px;
      color: var(--primary-color);
      white-space: nowrap;
      margin: 0;
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .toggle-btn,
  .theme-btn {
    background: none;
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 6px 12px;
    cursor: pointer;
    font-size: 16px;
    color: var(--text-color);

    &:hover {
      border-color: var(--primary-color);
      color: var(--primary-color);
    }
  }

  // ========== Body (Aside + Main) ==========
  .layout-body {
    flex: 1;
    display: flex;
    overflow: hidden;
  }

  .layout-sidebar {
    width: 220px;
    background-color: var(--bg-color-overlay);
    border-right: 1px solid var(--border-color-light);
    transition: width var(--transition-duration);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    overflow: hidden;

    .sidebar-collapsed & {
      width: 64px;
    }
  }

  .nav-menu {
    flex: 1;
    padding: 8px;
    overflow-y: auto;
  }

  .layout-content {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    background-color: var(--bg-color-page);
  }

  // ========== 路由过渡动画 ==========
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.25s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
