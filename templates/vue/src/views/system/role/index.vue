<script setup lang="ts">
  const roles = [
    { id: 1, name: 'admin', label: '超级管理员', description: '拥有所有权限', status: '启用' },
    { id: 2, name: 'editor', label: '编辑', description: '可编辑内容', status: '启用' },
    { id: 3, name: 'viewer', label: '只读', description: '只能查看', status: '启用' }
  ]
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <h2>角色管理</h2>
      <button class="btn-primary">+ 新增角色</button>
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>角色标识</th>
          <th>角色名称</th>
          <th>描述</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="role in roles" :key="role.id">
          <td>{{ role.id }}</td>
          <td><code>{{ role.name }}</code></td>
          <td>{{ role.label }}</td>
          <td>{{ role.description }}</td>
          <td>
            <span :class="role.status === '启用' ? 'status-active' : 'status-disabled'">
              {{ role.status }}
            </span>
          </td>
          <td>
            <button class="btn-link">编辑</button>
            <button class="btn-link">权限</button>
            <button class="btn-link danger">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped lang="scss">
  @import '@/styles/page-common.scss';

  code {
    background: var(--bg-color-page);
    padding: 2px 8px;
    border-radius: 3px;
    font-size: 13px;
    color: var(--primary-color);
  }
</style>

