export const useAuth = () => {
  // Inisialisasi store
  let authStore
  if (process.client) {
    // Client-side: gunakan Pinia
    const { useAuthStore: useAuthStorePinia } = await import('~/stores/auth')
    authStore = useAuthStorePinia()
  } else {
    // Server-side: create simple store
    authStore = {
      user: null,
      token: null,
      isAuthenticated: false,
      checkAuth: () => {},
      logout: () => {}
    }
  }

  const login = async (email, password) => {
    if (!authStore.login) {
      // Fallback jika store tidak tersedia
      try {
        const { $fetch } = useNuxtApp()
        const response = await $fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          body: { email, password }
        })

        if (response.success) {
          // Set cookie
          const tokenCookie = useCookie('token', { maxAge: 60 * 60 * 24 * 7 })
          tokenCookie.value = response.data.token
          
          if (response.data.user.role === 'admin') {
            navigateTo('/admin')
          } else {
            navigateTo('/dashboard')
          }
          
          return { success: true }
        }
      } catch (error) {
        return { success: false, error: error.data?.message || 'Login failed' }
      }
    }

    try {
      const result = await authStore.login(email, password)
      
      if (result?.success) {
        if (result.data?.user?.role === 'admin') {
          navigateTo('/admin')
        } else {
          navigateTo('/dashboard')
        }
      }
      
      return result
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' }
    }
  }

  const register = async (name, email, password) => {
    if (!authStore.register) {
      // Fallback
      try {
        const { $fetch } = useNuxtApp()
        const response = await $fetch('http://localhost:5000/api/auth/register', {
          method: 'POST',
          body: { name, email, password }
        })

        if (response.success) {
          const tokenCookie = useCookie('token', { maxAge: 60 * 60 * 24 * 7 })
          tokenCookie.value = response.data.token
          navigateTo('/dashboard')
          return { success: true }
        }
      } catch (error) {
        return { success: false, error: error.data?.message || 'Registration failed' }
      }
    }

    try {
      const result = await authStore.register(name, email, password)
      if (result?.success) {
        navigateTo('/dashboard')
      }
      return result
    } catch (error) {
      return { success: false, error: error.message || 'Registration failed' }
    }
  }

  const logout = () => {
    if (authStore.logout) {
      authStore.logout()
    } else {
      // Fallback
      const tokenCookie = useCookie('token')
      tokenCookie.value = null
      navigateTo('/login')
    }
  }

  const checkAuth = () => {
    if (authStore.checkAuth) {
      authStore.checkAuth()
    }
  }

  return {
    user: computed(() => authStore?.user || null),
    isAuthenticated: computed(() => authStore?.isAuthenticated || false),
    isAdmin: computed(() => authStore?.user?.role === 'admin'),
    login,
    register,
    logout,
    checkAuth
  }
}