<script setup lang="ts">
  import { ref } from 'vue'
  const title = computed(() => import.meta.env.VITE_APP_TITLE)
  const count = ref(0)
</script>

<template>
  <div class="home-page">
    <div class="welcome-card">
      <h1>👋 欢迎使用 {{title}}</h1>
      <p>
        该模板集成了 Vue 3 + Vite + TypeScript + Vue Router + Pinia + Axios + TailwindCSS
        等常用工具和最佳实践。
      </p>
      <div class="features">
        <div class="feature-item">
          <h3>⚡ Vite</h3>
          <p>下一代前端构建工具，极速开发体验</p>
        </div>
        <div class="feature-item">
          <h3>🦾 TypeScript</h3>
          <p>强类型语言支持，提高代码质量</p>
        </div>
        <div class="feature-item">
          <h3>🍍 Pinia</h3>
          <p>轻量灵活的状态管理方案</p>
        </div>
        <div class="feature-item">
          <h3>🧭 Vue Router</h3>
          <p>官方路由管理，支持懒加载</p>
        </div>
        <div class="feature-item">
          <h3>📦 Auto Import</h3>
          <p>API 和组件自动按需导入</p>
        </div>
        <div class="feature-item">
          <h3>🎨 TailwindCSS</h3>
          <p>即时按需原子化 CSS 引擎</p>
        </div>
      </div>
      <div class="counter">
        <button @click="count++">计数器: {{ count }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .home-page {
    max-width: 900px;
    margin: 0 auto;
  }

  .welcome-card {
    background: var(--bg-color-overlay);
    border-radius: var(--border-radius-lg);
    padding: 32px;
    box-shadow: var(--box-shadow-light);

    h1 {
      font-size: 28px;
      margin-bottom: 12px;
      color: var(--text-color);
    }

    > p {
      color: var(--text-color-secondary);
      font-size: 15px;
      margin-bottom: 24px;
    }
  }

  .features {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }

  .feature-item {
    padding: 16px;
    border: 1px solid var(--border-color-light);
    border-radius: var(--border-radius);
    transition: all 0.2s;

    &:hover {
      border-color: var(--primary-color);
      box-shadow: var(--box-shadow-light);
    }

    h3 {
      font-size: 16px;
      margin-bottom: 6px;
      color: var(--text-color);
    }

    p {
      font-size: 13px;
      color: var(--text-color-secondary);
    }
  }

  .counter {
    text-align: center;

    button {
      padding: 10px 24px;
      font-size: 15px;
      background-color: var(--primary-color);
      color: #fff;
      border: none;
      border-radius: var(--border-radius);
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background-color: var(--primary-color-dark);
      }
    }
  }
</style>

