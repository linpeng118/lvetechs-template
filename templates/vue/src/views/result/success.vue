<script setup lang="ts">
  import { useRouter } from 'vue-router'

  const router = useRouter()
</script>

<template>
  <div class="result-page">
    <div class="result-card">
      <div class="result-icon success">✅</div>
      <h1>操作成功</h1>
      <p>您的操作已成功完成，可以返回首页继续操作。</p>
      <div class="result-actions">
        <button class="btn-primary" @click="router.push('/')">返回首页</button>
        <button class="btn-outline" @click="router.back()">返回上一页</button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .result-page {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f5f7fa;
  }

  .result-card {
    text-align: center;
    padding: 60px 80px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  }

  .result-icon {
    font-size: 64px;
    margin-bottom: 20px;
  }

  h1 {
    font-size: 24px;
    color: #333;
    margin-bottom: 12px;
  }

  p {
    font-size: 15px;
    color: #909399;
    margin-bottom: 32px;
  }

  .result-actions {
    display: flex;
    gap: 12px;
    justify-content: center;
  }

  .btn-primary {
    padding: 10px 28px;
    background-color: #409eff;
    color: #fff;
    border: none;
    border-radius: 6px;
    font-size: 15px;
    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.85;
    }
  }

  .btn-outline {
    padding: 10px 28px;
    background: #fff;
    color: #606266;
    border: 1px solid #dcdfe6;
    border-radius: 6px;
    font-size: 15px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      border-color: #409eff;
      color: #409eff;
    }
  }
</style>

