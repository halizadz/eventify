<template>
  <div class="min-h-screen bg-gray-100">
    <AdminNavbar />
    <div class="flex">
      <AdminSidebar />
      <main class="flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import AdminNavbar from '~/components/AdminNavbar.vue';
import AdminSidebar from '~/components/AdminSidebar.vue';
</script>