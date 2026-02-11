<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'

  const router = useRouter()

  const form = ref({
    username: '',
    password: '',
    confirmPassword: ''
  })
  const loading = ref(false)

  async function handleRegister() {
    if (!form.value.username || !form.value.password) {
      alert('请填写完整信息')
      return
    }
    if (form.value.password !== form.value.confirmPassword) {
      alert('两次密码输入不一致')
      return
    }

    loading.value = true
    try {
      // TODO: 调用注册 API
      alert('注册成功！')
      router.push('/login')
    } catch (error) {
      console.error('注册失败:', error)
    } finally {
      loading.value = false
    }
  }
</script>

<template>
  <div class="register-page">
    <div class="register-card">
      <h2>用户注册</h2>
      <form @submit.prevent="handleRegister">
        <div class="form-item">
          <label>用户名</label>
          <input
            v-model="form.username"
            type="text"
            placeholder="请输入用户名"
            autocomplete="username"
          />
        </div>
        <div class="form-item">
          <label>密码</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            autocomplete="new-password"
          />
        </div>
        <div class="form-item">
          <label>确认密码</label>
          <input
            v-model="form.confirmPassword"
            type="password"
            placeholder="请再次输入密码"
            autocomplete="new-password"
          />
        </div>
        <button type="submit" class="register-btn" :disabled="loading">
          {{ loading ? '注册中...' : '注 册' }}
        </button>
        <div class="to-login">
          已有账号？
          <router-link to="/login">立即登录</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .register-page {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  }

  .register-card {
    width: 400px;
    padding: 40px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);

    h2 {
      text-align: center;
      margin-bottom: 32px;
      color: #333;
      font-size: 24px;
    }
  }

  .form-item {
    margin-bottom: 20px;

    label {
      display: block;
      margin-bottom: 6px;
      font-size: 14px;
      color: #606266;
    }

    input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #dcdfe6;
      border-radius: 6px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
      box-sizing: border-box;

      &:focus {
        border-color: #43e97b;
      }

      &::placeholder {
        color: #c0c4cc;
      }
    }
  }

  .register-btn {
    width: 100%;
    padding: 12px;
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    color: #fff;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
    transition: opacity 0.2s;
    margin-top: 8px;

    &:hover {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .to-login {
    text-align: center;
    margin-top: 16px;
    font-size: 14px;
    color: #909399;

    a {
      color: #43e97b;
      font-weight: 500;
    }
  }
</style>

