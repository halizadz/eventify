<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h1>
      <p class="text-gray-600">Welcome back, {{ auth.user?.name }}!</p>
    </div>
    
    <div class="grid md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white p-6 rounded-xl shadow">
        <div class="text-2xl font-bold text-violet-600 mb-2">{{ stats.totalEvents }}</div>
        <div class="text-gray-600">Total Events Joined</div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow">
        <div class="text-2xl font-bold text-green-600 mb-2">{{ stats.upcomingEvents }}</div>
        <div class="text-gray-600">Upcoming Events</div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow">
        <div class="text-2xl font-bold text-blue-600 mb-2">{{ stats.pastEvents }}</div>
        <div class="text-gray-600">Past Events</div>
      </div>
    </div>
    
    <div class="bg-white rounded-xl shadow">
      <div class="px-6 py-4 border-b">
        <h2 class="text-xl font-bold">My Events</h2>
      </div>
      
      <div v-if="loading" class="p-8">
        <LoadingSpinner />
      </div>
      
      <div v-else-if="myEvents.length === 0" class="p-8 text-center">
        <CalendarIcon class="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 class="text-xl font-semibold text-gray-600 mb-2">No events joined yet</h3>
        <p class="text-gray-500 mb-4">Join your first event to see it here!</p>
        <NuxtLink to="/events" class="text-violet-600 hover:text-violet-700 font-medium">
          Browse Events →
        </NuxtLink>
      </div>
      
      <div v-else class="divide-y">
        <div v-for="event in myEvents" :key="event.id" class="p-6 hover:bg-gray-50">
          <div class="flex flex-wrap justify-between items-start">
            <div class="mb-4 md:mb-0">
              <h3 class="text-lg font-bold mb-1">{{ event.title }}</h3>
              <div class="flex items-center text-gray-600 mb-2">
                <CalendarIcon class="w-4 h-4 mr-1" />
                <span class="text-sm">{{ formatDate(event.date) }} {{ event.time }}</span>
              </div>
              <div class="flex items-center text-gray-600">
                <MapPinIcon class="w-4 h-4 mr-1" />
                <span class="text-sm">{{ event.location }}</span>
              </div>
            </div>
            
            <div class="flex space-x-3">
              <NuxtLink
                :to="`/events/${event.id}`"
                class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
              >
                View Details
              </NuxtLink>
              <button
                @click="cancelRegistration(event.id)"
                class="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CalendarIcon, MapPinIcon } from '@heroicons/vue/24/outline';

const { get, del } = useApi();
const auth = useAuth();

const myEvents = ref([]);
const loading = ref(true);
const stats = reactive({
  totalEvents: 0,
  upcomingEvents: 0,
  pastEvents: 0
});

const fetchMyEvents = async () => {
  try {
    const response = await get('/events/my-events');
    myEvents.value = response.data;
    calculateStats();
  } catch (error) {
    console.error('Error fetching my events:', error);
  } finally {
    loading.value = false;
  }
};

const calculateStats = () => {
  const now = new Date();
  stats.totalEvents = myEvents.value.length;
  stats.upcomingEvents = myEvents.value.filter(event => 
    new Date(event.date + ' ' + event.time) > now
  ).length;
  stats.pastEvents = stats.totalEvents - stats.upcomingEvents;
};

const cancelRegistration = async (eventId) => {
  if (!confirm('Are you sure you want to cancel your registration?')) return;
  
  try {
    await del(`/events/${eventId}/register`);
    await fetchMyEvents();
    useToast().success('Registration cancelled successfully');
  } catch (error) {
    console.error('Error cancelling:', error);
  }
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

onMounted(async () => {
  await fetchMyEvents();
});
</script>