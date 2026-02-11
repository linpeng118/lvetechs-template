<script setup lang="ts">
  import { useRouter } from 'vue-router'

  const router = useRouter()

  // 示例数据
  const users = [
    { id: 1, username: 'admin', nickname: '管理员', role: '超级管理员', status: '启用' },
    { id: 2, username: 'editor', nickname: '编辑员', role: '编辑', status: '启用' },
    { id: 3, username: 'viewer', nickname: '访客', role: '只读', status: '禁用' }
  ]

  function goDetail(id: number) {
    router.push(`/user/detail/${id}`)
  }
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2>用户管理</h2>
      <button class="btn-primary">+ 新增用户</button>
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>用户名</th>
          <th>昵称</th>
          <th>角色</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.nickname }}</td>
          <td>{{ user.role }}</td>
          <td>
            <span :class="user.status === '启用' ? 'status-active' : 'status-disabled'">
              {{ user.status }}
            </span>
          </td>
          <td>
            <button class="btn-link" @click="goDetail(user.id)">详情</button>
            <button class="btn-link">编辑</button>
            <button class="btn-link danger">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped lang="scss">
  @import '@/styles/page-common.scss';
</style>

