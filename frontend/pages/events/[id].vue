<template>
  <div v-if="loading" class="flex justify-center py-12">
    <LoadingSpinner />
  </div>
  
  <div v-else-if="event" class="max-w-4xl mx-auto">
    <div class="mb-6">
      <NuxtLink to="/events" class="text-violet-600 hover:text-violet-700 flex items-center">
        ← Back to Events
      </NuxtLink>
    </div>
    
    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
      <div class="h-64 md:h-80 overflow-hidden">
        <img 
          :src="event.image_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200'"
          :alt="event.title"
          class="w-full h-full object-cover"
        />
      </div>
      
      <div class="p-8">
        <div class="flex flex-wrap justify-between items-start mb-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ event.title }}</h1>
            <div class="flex items-center space-x-4 text-gray-600">
              <div class="flex items-center">
                <CalendarIcon class="w-5 h-5 mr-2" />
                <span>{{ formatDate(event.date) }} {{ event.time }}</span>
              </div>
              <div class="flex items-center">
                <MapPinIcon class="w-5 h-5 mr-2" />
                <span>{{ event.location }}</span>
              </div>
            </div>
          </div>
          
          <div class="bg-violet-50 px-4 py-2 rounded-lg">
            <div class="text-violet-700 font-bold text-lg">
              {{ event.registered_count || 0 }} / {{ event.max_participants }}
            </div>
            <div class="text-violet-600 text-sm">Participants</div>
          </div>
        </div>
        
        <div class="mb-8">
          <h2 class="text-xl font-bold mb-4">About This Event</h2>
          <p class="text-gray-700 whitespace-pre-line">{{ event.description }}</p>
        </div>
        
        <div class="mb-8">
          <h3 class="text-lg font-bold mb-2">Organizer</h3>
          <div class="flex items-center">
            <div class="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
              <span class="text-violet-600 font-bold">{{ event.organizer_name?.charAt(0) }}</span>
            </div>
            <span class="ml-3 font-medium">{{ event.organizer_name }}</span>
          </div>
        </div>
        
        <div class="pt-6 border-t">
          <div class="flex justify-between items-center">
            <div class="text-sm text-gray-500">
              Created on {{ new Date(event.created_at).toLocaleDateString('id-ID') }}
            </div>
            
            <template v-if="auth.isAuthenticated">
              <button
                v-if="isRegistered"
                @click="cancelRegistration"
                class="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium"
              >
                Cancel Registration
              </button>
              <button
                v-else-if="event.registered_count < event.max_participants"
                @click="registerToEvent"
                :disabled="registering"
                class="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 font-medium disabled:opacity-50"
              >
                {{ registering ? 'Registering...' : 'Register Now' }}
              </button>
              <div v-else class="text-red-600 font-medium">
                Event is full
              </div>
            </template>
            
            <NuxtLink
              v-else
              to="/login"
              class="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 font-medium"
            >
              Login to Register
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CalendarIcon, MapPinIcon } from '@heroicons/vue/24/outline';

const route = useRoute();
const { get, post, del } = useApi();
const auth = useAuth();

const event = ref(null);
const loading = ref(true);
const isRegistered = ref(false);
const registering = ref(false);

const fetchEvent = async () => {
  try {
    const response = await get(`/events/${route.params.id}`);
    event.value = response.data;
  } catch (error) {
    console.error('Error fetching event:', error);
  } finally {
    loading.value = false;
  }
};

const checkRegistration = async () => {
  if (!auth.isAuthenticated) return;
  
  try {
    const response = await get(`/events/${route.params.id}/check-registration`);
    isRegistered.value = response.data.registered;
  } catch (error) {
    // Endpoint might not exist, handle gracefully
  }
};

const registerToEvent = async () => {
  if (!auth.isAuthenticated) {
    navigateTo('/login');
    return;
  }
  
  registering.value = true;
  try {
    await post(`/events/${route.params.id}/register`);
    isRegistered.value = true;
    useToast().success('Successfully registered to event!');
    await fetchEvent(); // Refresh event data
  } catch (error) {
    console.error('Error registering:', error);
  } finally {
    registering.value = false;
  }
};

const cancelRegistration = async () => {
  try {
    await del(`/events/${route.params.id}/register`);
    isRegistered.value = false;
    useToast().success('Registration cancelled successfully');
    await fetchEvent(); // Refresh event data
  } catch (error) {
    console.error('Error cancelling:', error);
  }
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

onMounted(async () => {
  await Promise.all([fetchEvent(), checkRegistration()]);
});
</script>