<script setup lang="ts">
  import { useRoute, useRouter } from 'vue-router'

  const route = useRoute()
  const router = useRouter()
  const userId = route.params.id
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2>用户详情 #{{ userId }}</h2>
      <button class="btn-primary" @click="router.back()">← 返回</button>
    </div>
    <div class="page-card">
      <div class="detail-grid">
        <div class="detail-item">
          <label>用户 ID</label>
          <span>{{ userId }}</span>
        </div>
        <div class="detail-item">
          <label>用户名</label>
          <span>admin</span>
        </div>
        <div class="detail-item">
          <label>昵称</label>
          <span>管理员</span>
        </div>
        <div class="detail-item">
          <label>角色</label>
          <span>超级管理员</span>
        </div>
        <div class="detail-item">
          <label>状态</label>
          <span class="status-active">启用</span>
        </div>
        <div class="detail-item">
          <label>创建时间</label>
          <span>2024-01-01 00:00:00</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  @import '@/styles/page-common.scss';

  .detail-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
  }

  .detail-item {
    display: flex;
    flex-direction: column;
    gap: 6px;

    label {
      font-size: 13px;
      color: var(--text-color-secondary);
    }

    span {
      font-size: 15px;
      color: var(--text-color);
    }
  }
</style>

