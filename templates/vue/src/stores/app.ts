import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore(
  'app',
  () => {
    const sidebarCollapsed = ref(false)
    const theme = ref<'light' | 'dark'>('light')
    const language = ref('zh-CN')

    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    function setTheme(val: 'light' | 'dark') {
      theme.value = val
      document.documentElement.setAttribute('data-theme', val)
    }

    function setLanguage(val: string) {
      language.value = val
    }

    return {
      sidebarCollapsed,
      theme,
      language,
      toggleSidebar,
      setTheme,
      setLanguage
    }
  },
  {
    persist: {
      key: 'app-store',
      paths: ['theme', 'language', 'sidebarCollapsed']
    }
  }
)

