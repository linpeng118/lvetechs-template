<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUserStore } from '@/stores/user'

  const router = useRouter()
  const userStore = useUserStore()

  const form = ref({
    username: '',
    password: ''
  })
  const loading = ref(false)

  async function handleLogin() {
    if (!form.value.username || !form.value.password) {
      alert('请输入用户名和密码')
      return
    }

    loading.value = true
    try {
      // TODO: 调用登录 API
      // const res = await loginApi(form.value)
      // userStore.setToken(res.data.token)

      // 模拟登录
      userStore.setToken('mock-token')
      userStore.setUserInfo({
        id: 1,
        username: form.value.username,
        nickname: '管理员',
        avatar: '',
        roles: ['admin']
      })

      router.push('/')
    } catch (error) {
      console.error('登录失败:', error)
    } finally {
      loading.value = false
    }
  }
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <h2>用户登录</h2>
      <form @submit.prevent="handleLogin">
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
            autocomplete="current-password"
          />
        </div>
        <button type="submit" class="login-btn" :disabled="loading">
          {{ loading ? '登录中...' : '登 录' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .login-page {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .login-card {
    width: 380px;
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
        border-color: #409eff;
      }

      &::placeholder {
        color: #c0c4cc;
      }
    }
  }

  .login-btn {
    width: 100%;
    padding: 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
</style>

