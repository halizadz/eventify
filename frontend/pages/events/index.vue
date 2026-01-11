<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">All Events</h1>
      <p class="text-gray-600">Discover and join amazing events</p>
    </div>
    
    <div v-if="loading" class="grid md:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="bg-gray-200 rounded-xl h-64 animate-pulse"></div>
    </div>
    
    <div v-else-if="events.length === 0" class="text-center py-12">
      <CalendarIcon class="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 class="text-xl font-semibold text-gray-600 mb-2">No events found</h3>
      <p class="text-gray-500">Check back later for upcoming events!</p>
    </div>
    
    <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EventCard
        v-for="event in events"
        :key="event.id"
        :event="event"
        :is-registered="isRegistered(event.id)"
        @register="registerToEvent(event.id)"
        @cancel="cancelRegistration(event.id)"
      />
    </div>
  </div>
</template>

<script setup>
import { CalendarIcon } from '@heroicons/vue/24/outline';

const { get, post, del } = useApi();
const auth = useAuth();

const events = ref([]);
const loading = ref(true);
const registrations = ref([]);

const fetchEvents = async () => {
  try {
    const response = await get('/events');
    events.value = response.data;
  } catch (error) {
    console.error('Error fetching events:', error);
  } finally {
    loading.value = false;
  }
};

const fetchRegistrations = async () => {
  if (!auth.isAuthenticated) return;
  
  try {
    const response = await get('/events/registered');
    registrations.value = response.data;
  } catch (error) {
    console.error('Error fetching registrations:', error);
  }
};

const isRegistered = (eventId) => {
  return registrations.value.some(reg => reg.event_id === eventId);
};

const registerToEvent = async (eventId) => {
  if (!auth.isAuthenticated) {
    navigateTo('/login');
    return;
  }
  
  try {
    await post(`/events/${eventId}/register`);
    await fetchRegistrations();
    useToast().success('Successfully registered to event!');
  } catch (error) {
    console.error('Error registering:', error);
  }
};

const cancelRegistration = async (eventId) => {
  try {
    await del(`/events/${eventId}/register`);
    await fetchRegistrations();
    useToast().success('Registration cancelled successfully');
  } catch (error) {
    console.error('Error cancelling:', error);
  }
};

onMounted(async () => {
  await Promise.all([fetchEvents(), fetchRegistrations()]);
});
</script>