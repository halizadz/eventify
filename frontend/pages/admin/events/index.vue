<template>
  <LayoutAdmin>
    <div class="mb-8">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Manage Events</h1>
          <p class="text-gray-600">Create, edit, and manage all events</p>
        </div>
        <NuxtLink
          to="/admin/events/create"
          class="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 font-medium"
        >
          + New Event
        </NuxtLink>
      </div>
    </div>
    
    <div class="bg-white rounded-xl shadow overflow-hidden">
      <div class="px-6 py-4 border-b">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <div class="relative">
              <MagnifyingGlassIcon class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                v-model="search"
                type="text"
                placeholder="Search events..."
                class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
            </div>
            <select
              v-model="filter"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            >
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past</option>
            </select>
          </div>
          <div class="text-sm text-gray-500">
            {{ filteredEvents.length }} events found
          </div>
        </div>
      </div>
      
      <div v-if="loading" class="p-8">
        <LoadingSpinner />
      </div>
      
      <div v-else-if="filteredEvents.length === 0" class="p-8 text-center">
        <CalendarIcon class="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 class="text-xl font-semibold text-gray-600 mb-2">No events found</h3>
        <p class="text-gray-500">Create your first event to get started!</p>
      </div>
      
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Event
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date & Time
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Participants
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="event in filteredEvents" :key="event.id" class="hover:bg-gray-50">
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <div class="h-10 w-10 flex-shrink-0">
                    <img
                      :src="event.image_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100'"
                      :alt="event.title"
                      class="h-10 w-10 rounded-lg object-cover"
                    />
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ event.title }}</div>
                    <div class="text-sm text-gray-500 truncate max-w-xs">{{ event.location }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ formatDate(event.date) }}</div>
                <div class="text-sm text-gray-500">{{ event.time }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">
                  {{ event.registered_count || 0 }} / {{ event.max_participants }}
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div 
                    :class="[
                      'h-2 rounded-full',
                      getPercentage(event) >= 80 ? 'bg-red-500' :
                      getPercentage(event) >= 50 ? 'bg-yellow-500' : 'bg-green-500'
                    ]"
                    :style="{ width: getPercentage(event) + '%' }"
                  ></div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="[
                  'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                  isUpcoming(event) 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                ]">
                  {{ isUpcoming(event) ? 'Upcoming' : 'Past' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex space-x-2">
                  <NuxtLink
                    :to="`/admin/events/edit-${event.id}`"
                    class="text-violet-600 hover:text-violet-900"
                  >
                    Edit
                  </NuxtLink>
                  <NuxtLink
                    :to="`/events/${event.id}`"
                    class="text-blue-600 hover:text-blue-900"
                  >
                    View
                  </NuxtLink>
                  <button
                    @click="deleteEvent(event.id)"
                    class="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-if="filteredEvents.length > 0" class="px-6 py-4 border-t flex items-center justify-between">
        <div class="text-sm text-gray-500">
          Showing {{ filteredEvents.length }} of {{ events.length }} events
        </div>
      </div>
    </div>
  </LayoutAdmin>
</template>

<script setup>
import LayoutAdmin from '~/layouts/admin.vue';
import {
  CalendarIcon,
  MagnifyingGlassIcon
} from '@heroicons/vue/24/outline';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const { get, del } = useApi();
const toast = useToast();

const events = ref([]);
const loading = ref(true);
const search = ref('');
const filter = ref('all');

const fetchEvents = async () => {
  try {
    const response = await get('/events');
    events.value = response.data;
  } catch (error) {
    console.error('Error fetching events:', error);
    toast.error('Failed to load events');
  } finally {
    loading.value = false;
  }
};

const filteredEvents = computed(() => {
  let filtered = events.value;
  
  // Apply search filter
  if (search.value) {
    const searchTerm = search.value.toLowerCase();
    filtered = filtered.filter(event =>
      event.title.toLowerCase().includes(searchTerm) ||
      event.description?.toLowerCase().includes(searchTerm) ||
      event.location.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply date filter
  if (filter.value === 'upcoming') {
    filtered = filtered.filter(event => isUpcoming(event));
  } else if (filter.value === 'past') {
    filtered = filtered.filter(event => !isUpcoming(event));
  }
  
  // Sort by date (upcoming first)
  return filtered.sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
});

const isUpcoming = (event) => {
  const eventDate = new Date(event.date + ' ' + event.time);
  return eventDate > new Date();
};

const getPercentage = (event) => {
  const registered = event.registered_count || 0;
  const max = event.max_participants || 1;
  return Math.min(Math.round((registered / max) * 100), 100);
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

const deleteEvent = async (eventId) => {
  if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
    return;
  }
  
  try {
    await del(`/events/${eventId}`);
    toast.success('Event deleted successfully');
    await fetchEvents();
  } catch (error) {
    console.error('Error deleting event:', error);
    toast.error('Failed to delete event');
  }
};

onMounted(async () => {
  await fetchEvents();
});
</script>