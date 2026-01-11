<template>
  <nav class="bg-white shadow-lg">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
          <NuxtLink to="/" class="text-2xl font-bold text-violet-700">
            Eventify
          </NuxtLink>
        </div>
        
        <div class="hidden md:flex items-center space-x-4">
          <NuxtLink to="/events" class="text-gray-700 hover:text-violet-600">
            Events
          </NuxtLink>
          
          <template v-if="isAuthenticated">
            <NuxtLink 
              v-if="user?.role === 'admin'"
              to="/admin"
              class="text-gray-700 hover:text-violet-600"
            >
              Admin
            </NuxtLink>
            <NuxtLink 
              v-else
              to="/dashboard"
              class="text-gray-700 hover:text-violet-600"
            >
              Dashboard
            </NuxtLink>
            
            <div class="flex items-center space-x-2">
              <span class="text-gray-600">{{ user?.name || 'User' }}</span>
              <button
                @click="logout"
                class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </template>
          
          <template v-else>
            <NuxtLink
              to="/login"
              class="px-4 py-2 text-violet-600 border border-violet-600 rounded-lg hover:bg-violet-50"
            >
              Login
            </NuxtLink>
            <NuxtLink
              to="/register"
              class="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700"
            >
              Register
            </NuxtLink>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Gunakan composable langsung tanpa store untuk sementara
const user = ref(null)
const isAuthenticated = ref(false)

// Check auth status
onMounted(() => {
  const tokenCookie = useCookie('token')
  if (tokenCookie.value) {
    try {
      // Decode token untuk mendapatkan user info
      const base64Url = tokenCookie.value.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      user.value = JSON.parse(atob(base64))
      isAuthenticated.value = true
    } catch (error) {
      console.error('Token decode error:', error)
    }
  }
})

const logout = () => {
  const tokenCookie = useCookie('token')
  tokenCookie.value = null
  user.value = null
  isAuthenticated.value = false
  navigateTo('/login')
}
</script>