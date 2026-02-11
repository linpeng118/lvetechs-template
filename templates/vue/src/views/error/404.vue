<script setup lang="ts">
  import { useRouter } from 'vue-router'

  const router = useRouter()
</script>

<template>
  <div class="not-found-page">
    <div class="content">
      <h1>404</h1>
      <p>抱歉，您访问的页面不存在</p>
      <button @click="router.push('/')">返回首页</button>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .not-found-page {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--bg-color-page);
  }

  .content {
    text-align: center;

    h1 {
      font-size: 120px;
      font-weight: 700;
      color: var(--primary-color);
      line-height: 1;
      margin-bottom: 16px;
    }

    p {
      font-size: 18px;
      color: var(--text-color-secondary);
      margin-bottom: 32px;
    }

    button {
      padding: 10px 28px;
      background-color: var(--primary-color);
      color: #fff;
      border: none;
      border-radius: var(--border-radius);
      font-size: 15px;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background-color: var(--primary-color-dark);
      }
    }
  }
</style>

