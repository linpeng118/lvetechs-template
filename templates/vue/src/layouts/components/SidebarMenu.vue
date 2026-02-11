<script setup lang="ts">
  import { ref } from 'vue'
  import { useRoute } from 'vue-router'
  import type { MenuItem } from '../menuConfig'

  defineProps<{
    menus: MenuItem[]
    collapsed: boolean
    depth?: number
  }>()

  const route = useRoute()

  /** 记录展开的子菜单路径 */
  const expandedMenus = ref<Set<string>>(new Set())

  function toggleSubMenu(path: string) {
    if (expandedMenus.value.has(path)) {
      expandedMenus.value.delete(path)
    } else {
      expandedMenus.value.add(path)
    }
  }

  function isExpanded(path: string): boolean {
    return expandedMenus.value.has(path)
  }

  /** 判断当前菜单项是否激活 (自身或子级匹配当前路由) */
  function isActive(item: MenuItem): boolean {
    if (route.path === item.path) return true
    if (item.children) {
      return item.children.some((child) => isActive(child))
    }
    return false
  }
</script>

<template>
  <template v-for="menu in menus" :key="menu.path">
    <template v-if="!menu.hidden">
      <!-- 有子菜单 -->
      <div v-if="menu.children && menu.children.length" class="sub-menu">
        <div
          class="nav-item sub-menu-title"
          :class="{ active: isActive(menu) }"
          :style="{ paddingLeft: `${(depth || 0) * 12 + 12}px` }"
          @click="toggleSubMenu(menu.path)"
        >
          <span v-if="menu.icon" class="nav-icon">{{ menu.icon }}</span>
          <span v-show="!collapsed" class="nav-text">{{ menu.title }}</span>
          <span v-show="!collapsed" class="arrow" :class="{ expanded: isExpanded(menu.path) }">
            ▸
          </span>
        </div>
        <!-- 子菜单递归 -->
        <transition name="submenu">
          <div v-show="isExpanded(menu.path) && !collapsed" class="sub-menu-list">
            <SidebarMenu
              :menus="menu.children"
              :collapsed="collapsed"
              :depth="(depth || 0) + 1"
            />
          </div>
        </transition>
      </div>

      <!-- 无子菜单，叶子节点 -->
      <router-link
        v-else
        :to="menu.path"
        class="nav-item"
        :class="{ active: route.path === menu.path }"
        :style="{ paddingLeft: `${(depth || 0) * 12 + 12}px` }"
      >
        <span v-if="menu.icon" class="nav-icon">{{ menu.icon }}</span>
        <span v-show="!collapsed" class="nav-text">{{ menu.title }}</span>
      </router-link>
    </template>
  </template>
</template>

<style scoped lang="scss">
  .nav-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border-radius: var(--border-radius);
    color: var(--text-color-regular);
    transition: all 0.2s;
    margin-bottom: 2px;
    cursor: pointer;
    user-select: none;

    &:hover,
    &.router-link-active,
    &.active {
      background-color: var(--primary-color);
      color: #fff;
    }
  }

  .nav-icon {
    font-size: 16px;
    flex-shrink: 0;
  }

  .nav-text {
    white-space: nowrap;
    overflow: hidden;
  }

  .sub-menu-title {
    position: relative;

    .arrow {
      margin-left: auto;
      font-size: 12px;
      transition: transform 0.25s;

      &.expanded {
        transform: rotate(90deg);
      }
    }
  }

  .sub-menu-list {
    overflow: hidden;
  }

  // 子菜单展开收起动画
  .submenu-enter-active,
  .submenu-leave-active {
    transition: all 0.25s ease;
    max-height: 500px;
  }

  .submenu-enter-from,
  .submenu-leave-to {
    max-height: 0;
    opacity: 0;
  }
</style>

