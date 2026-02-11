<script setup lang="ts">
  import { useRouter } from 'vue-router'

  const router = useRouter()
</script>

<template>
  <div class="screen-page">
    <!-- 顶部标题栏 -->
    <header class="screen-header">
      <button class="back-btn" @click="router.push('/')">← 返回</button>
      <h1>数据大屏</h1>
      <span class="screen-time">{{ new Date().toLocaleString() }}</span>
    </header>

    <!-- 数据面板 -->
    <div class="screen-body">
      <div class="panel">
        <h3>总用户数</h3>
        <div class="panel-value">12,580</div>
        <p class="panel-desc">较昨日 +128</p>
      </div>
      <div class="panel">
        <h3>今日活跃</h3>
        <div class="panel-value">3,426</div>
        <p class="panel-desc">活跃率 27.2%</p>
      </div>
      <div class="panel">
        <h3>今日订单</h3>
        <div class="panel-value">856</div>
        <p class="panel-desc">较昨日 +52</p>
      </div>
      <div class="panel">
        <h3>今日营收</h3>
        <div class="panel-value">¥98,320</div>
        <p class="panel-desc">较昨日 +12.3%</p>
      </div>
      <div class="panel wide">
        <h3>📊 数据图表区域</h3>
        <div class="chart-placeholder">
          <p>此处可集成 ECharts / Chart.js 等图表库</p>
        </div>
      </div>
      <div class="panel wide">
        <h3>🗺️ 地图区域</h3>
        <div class="chart-placeholder">
          <p>此处可集成地图或其他可视化组件</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .screen-page {
    height: 100vh;
    background: #0d1b2a;
    color: #e0e6ed;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .screen-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    background: rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    h1 {
      font-size: 22px;
      background: linear-gradient(90deg, #00d2ff, #928dff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .screen-time {
      font-size: 13px;
      color: #8892a4;
    }
  }

  .back-btn {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #e0e6ed;
    padding: 6px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 13px;

    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  }

  .screen-body {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    padding: 20px 24px;
    overflow-y: auto;
  }

  .panel {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 20px;

    h3 {
      font-size: 14px;
      color: #8892a4;
      margin-bottom: 12px;
    }

    &.wide {
      grid-column: span 2;
    }
  }

  .panel-value {
    font-size: 32px;
    font-weight: 700;
    background: linear-gradient(90deg, #00d2ff, #928dff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 8px;
  }

  .panel-desc {
    font-size: 13px;
    color: #67c23a;
  }

  .chart-placeholder {
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed rgba(255, 255, 255, 0.15);
    border-radius: 6px;
    color: #8892a4;
    font-size: 14px;
  }
</style>

