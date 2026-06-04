import { defineStore } from 'pinia'

const STORAGE_KEY = 'mall_user_info'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  }),
  getters: {
    isLoggedIn: (state) => !!state.userInfo
  },
  actions: {
    setUser(user) {
      this.userInfo = user
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    },
    clearUser() {
      this.userInfo = null
      localStorage.removeItem(STORAGE_KEY)
    },
    hydrateUser() {
      const cached = localStorage.getItem(STORAGE_KEY)
      this.userInfo = cached ? JSON.parse(cached) : null
    }
  }
})
