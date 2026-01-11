<template>
  <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
    <div class="h-48 overflow-hidden">
      <img 
        :src="event.image_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600'"
        :alt="event.title"
        class="w-full h-full object-cover"
      />
    </div>
    
    <div class="p-6">
      <div class="flex justify-between items-start mb-3">
        <h3 class="text-xl font-bold text-gray-900">{{ event.title }}</h3>
        <span class="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-sm">
          {{ event.registered_count || 0 }}/{{ event.max_participants }}
        </span>
      </div>
      
      <p class="text-gray-600 mb-4 line-clamp-2">{{ event.description }}</p>
      
      <div class="space-y-2 mb-4">
        <div class="flex items-center text-gray-700">
          <CalendarIcon class="w-5 h-5 mr-2" />
          <span>{{ formatDate(event.date) }} {{ event.time }}</span>
        </div>
        <div class="flex items-center text-gray-700">
          <MapPinIcon class="w-5 h-5 mr-2" />
          <span>{{ event.location }}</span>
        </div>
      </div>
      
      <div class="flex justify-between items-center">
        <NuxtLink
          :to="`/events/${event.id}`"
          class="text-violet-600 hover:text-violet-700 font-medium"
        >
          View Details →
        </NuxtLink>
        
        <template v-if="isAuthenticated">
          <button
            v-if="isRegistered"
            @click="$emit('cancel')"
            class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
          >
            Cancel
          </button>
          <button
            v-else-if="event.registered_count < event.max_participants"
            @click="$emit('register')"
            class="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 text-sm"
          >
            Register
          </button>
          <span
            v-else
            class="px-4 py-2 bg-gray-300 text-gray-600 rounded-lg text-sm"
          >
            Full
          </span>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CalendarIcon, MapPinIcon } from '@heroicons/vue/24/outline';

defineProps({
  event: {
    type: Object,
    required: true
  },
  isRegistered: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['register', 'cancel']);

const auth = useAuth();
const isAuthenticated = computed(() => auth.isAuthenticated);

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
</script>