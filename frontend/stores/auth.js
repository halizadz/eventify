import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    isAuthenticated: false
  }),

  actions: {
    setAuth(data) {
      this.user = data.user
      this.token = data.token
      this.isAuthenticated = true
      
      // Set cookie
      const tokenCookie = useCookie('token', { maxAge: 60 * 60 * 24 * 7 })
      tokenCookie.value = data.token
      
      // Set user in localStorage for persistence
      if (process.client) {
        localStorage.setItem('user', JSON.stringify(data.user))
      }
    },

    clearAuth() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      
      const tokenCookie = useCookie('token')
      tokenCookie.value = null
      
      if (process.client) {
        localStorage.removeItem('user')
      }
    },

    async login(email, password) {
      try {
        const { $fetch } = useNuxtApp()
        const response = await $fetch('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
          headers: {
            'Content-Type': 'application/json'
          }
        })

        if (response.success) {
          this.setAuth(response.data)
          return { success: true, data: response.data }
        }
      } catch (error) {
        console.error('Login error:', error)
        return { success: false, error: error.data?.message || 'Login failed' }
      }
    },

    async register(name, email, password) {
      try {
        const { $fetch } = useNuxtApp()
        const response = await $fetch('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password }),
          headers: {
            'Content-Type': 'application/json'
          }
        })

        if (response.success) {
          this.setAuth(response.data)
          return { success: true, data: response.data }
        }
      } catch (error) {
        console.error('Register error:', error)
        return { success: false, error: error.data?.message || 'Registration failed' }
      }
    },

    logout() {
      this.clearAuth()
      navigateTo('/login')
    },

    checkAuth() {
      // Check token from cookie
      const tokenCookie = useCookie('token')
      
      if (tokenCookie.value && !this.isAuthenticated) {
        try {
          // Decode JWT token to get user info
          const base64Url = tokenCookie.value.split('.')[1]
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
          const user = JSON.parse(atob(base64))
          
          this.user = user
          this.token = tokenCookie.value
          this.isAuthenticated = true
        } catch (error) {
          console.error('Token decode error:', error)
          this.clearAuth()
        }
      }
      
      // Fallback to localStorage for client-side
      if (process.client && !this.isAuthenticated) {
        const userData = localStorage.getItem('user')
        if (userData) {
          try {
            this.user = JSON.parse(userData)
            this.isAuthenticated = true
          } catch (error) {
            localStorage.removeItem('user')
          }
        }
      }
    }
  }
})