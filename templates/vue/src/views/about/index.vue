<script setup lang="ts">
</script>

<template>
  <div class="about-page">
    <div class="about-card">
      <h1>关于</h1>
      <p>这是一个基于 Vue 3 的现代化前端模板项目。</p>
      <ul>
        <li>Vue 3 Composition API</li>
        <li>Vite 5 构建工具</li>
        <li>TypeScript 5 类型支持</li>
        <li>Vue Router 4 路由管理</li>
        <li>Pinia 状态管理 (支持持久化)</li>
        <li>Axios 请求封装 (拦截器 + 类型)</li>
        <li>TailwindCSS</li>
        <li>unplugin-auto-import 自动导入</li>
        <li>ESLint + Prettier 代码规范</li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .about-page {
    max-width: 700px;
    margin: 0 auto;
  }

  .about-card {
    background: var(--bg-color-overlay);
    border-radius: var(--border-radius-lg);
    padding: 32px;
    box-shadow: var(--box-shadow-light);

    h1 {
      font-size: 24px;
      margin-bottom: 12px;
      color: var(--text-color);
    }

    p {
      color: var(--text-color-secondary);
      margin-bottom: 16px;
    }

    ul {
      list-style: none;
      padding: 0;

      li {
        padding: 8px 0;
        border-bottom: 1px solid var(--border-color-light);
        color: var(--text-color-regular);

        &::before {
          content: '✅ ';
        }

        &:last-child {
          border-bottom: none;
        }
      }
    }
  }
</style>

