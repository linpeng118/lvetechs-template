<script setup lang="ts">
  import { useRouter } from 'vue-router'

  const router = useRouter()
</script>

<template>
  <div class="forbidden-page">
    <div class="content">
      <h1>403</h1>
      <p>抱歉，您没有权限访问此页面</p>
      <button @click="router.push('/')">返回首页</button>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .forbidden-page {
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
      color: var(--warning-color);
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

