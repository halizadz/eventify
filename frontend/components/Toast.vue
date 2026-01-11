<template>
  <div v-if="show" class="fixed top-4 right-4 z-50">
    <div :class="[
      'px-6 py-4 rounded-lg shadow-lg text-white max-w-md',
      type === 'success' ? 'bg-green-500' :
      type === 'error' ? 'bg-red-500' :
      type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
    ]">
      <div class="flex items-center">
        <span>{{ message }}</span>
        <button @click="close" class="ml-4 text-white hover:text-gray-200">
          ×
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  message: String,
  type: {
    type: String,
    default: 'info'
  },
  duration: {
    type: Number,
    default: 3000
  }
});

const show = ref(true);

onMounted(() => {
  setTimeout(() => {
    show.value = false;
  }, props.duration);
});

const close = () => {
  show.value = false;
};
</script>