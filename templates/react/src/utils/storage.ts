/**
 * localStorage 封装
 */
export const storage = {
  set(key: string, value: any): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error('localStorage set error:', e)
    }
  },

  get<T = any>(key: string, defaultValue?: T): T | undefined {
    try {
      const value = window.localStorage.getItem(key)
      if (value !== null) {
        return JSON.parse(value) as T
      }
      return defaultValue
    } catch (e) {
      console.error('localStorage get error:', e)
      return defaultValue
    }
  },

  remove(key: string): void {
    window.localStorage.removeItem(key)
  },

  clear(): void {
    window.localStorage.clear()
  }
}

/**
 * sessionStorage 封装
 */
export const sessionStore = {
  set(key: string, value: any): void {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error('sessionStorage set error:', e)
    }
  },

  get<T = any>(key: string, defaultValue?: T): T | undefined {
    try {
      const value = window.sessionStorage.getItem(key)
      if (value !== null) {
        return JSON.parse(value) as T
      }
      return defaultValue
    } catch (e) {
      console.error('sessionStorage get error:', e)
      return defaultValue
    }
  },

  remove(key: string): void {
    window.sessionStorage.removeItem(key)
  },

  clear(): void {
    window.sessionStorage.clear()
  }
}

