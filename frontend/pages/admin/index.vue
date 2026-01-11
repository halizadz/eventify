<template>
  <LayoutAdmin>
    <div>
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p class="text-gray-600">Manage events and participants</p>
      </div>
      
      <div class="grid md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white p-6 rounded-xl shadow">
          <div class="text-2xl font-bold text-violet-600 mb-2">{{ stats.totalEvents }}</div>
          <div class="text-gray-600">Total Events</div>
        </div>
        <div class="bg-white p-6 rounded-xl shadow">
          <div class="text-2xl font-bold text-green-600 mb-2">{{ stats.totalParticipants }}</div>
          <div class="text-gray-600">Total Participants</div>
        </div>
        <div class="bg-white p-6 rounded-xl shadow">
          <div class="text-2xl font-bold text-blue-600 mb-2">{{ stats.upcomingEvents }}</div>
          <div class="text-gray-600">Upcoming Events</div>
        </div>
        <div class="bg-white p-6 rounded-xl shadow">
          <div class="text-2xl font-bold text-orange-600 mb-2">{{ stats.totalUsers }}</div>
          <div class="text-gray-600">Total Users</div>
        </div>
      </div>
      
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl shadow">
          <div class="px-6 py-4 border-b">
            <h2 class="text-xl font-bold">Recent Events</h2>
          </div>
          <div class="p-4">
            <div v-for="event in recentEvents" :key="event.id" class="mb-4 last:mb-0">
              <div class="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg">
                <div>
                  <h4 class="font-medium">{{ event.title }}</h4>
                  <p class="text-sm text-gray-500">{{ event.registered_count }} participants</p>
                </div>
                <NuxtLink
                  :to="`/admin/events/${event.id}/edit`"
                  class="text-violet-600 hover:text-violet-700 text-sm"
                >
                  Edit
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl shadow">
          <div class="px-6 py-4 border-b">
            <h2 class="text-xl font-bold">Quick Actions</h2>
          </div>
          <div class="p-4 space-y-3">
            <NuxtLink
              to="/admin/events/create"
              class="flex items-center p-4 bg-violet-50 text-violet-700 rounded-lg hover:bg-violet-100"
            >
              <PlusIcon class="w-5 h-5 mr-3" />
              <span>Create New Event</span>
            </NuxtLink>
            <NuxtLink
              to="/admin/events"
              class="flex items-center p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100"
            >
              <ListBulletIcon class="w-5 h-5 mr-3" />
              <span>Manage All Events</span>
            </NuxtLink>
            <button
              @click="refreshData"
              class="w-full flex items-center p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100"
            >
              <ArrowPathIcon class="w-5 h-5 mr-3" />
              <span>Refresh Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </LayoutAdmin>
</template>

<script setup>
import LayoutAdmin from '~/layouts/admin.vue';
import { 
  PlusIcon, 
  ListBulletIcon, 
  ArrowPathIcon 
} from '@heroicons/vue/24/outline';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const { get } = useApi();

const stats = reactive({
  totalEvents: 0,
  totalParticipants: 0,
  upcomingEvents: 0,
  totalUsers: 0
});

const recentEvents = ref([]);

const fetchDashboardData = async () => {
  try {
    // Fetch events
    const eventsRes = await get('/events');
    const events = eventsRes.data;
    
    // Calculate stats
    stats.totalEvents = events.length;
    stats.totalParticipants = events.reduce((sum, event) => sum + (event.registered_count || 0), 0);
    stats.upcomingEvents = events.filter(event => 
      new Date(event.date + ' ' + event.time) > new Date()
    ).length;
    
    // Get recent events
    recentEvents.value = events
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 5);
    
    // Fetch user count
    const usersRes = await get('/admin/users/count');
    stats.totalUsers = usersRes.data.count || 0;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
  }
};

const refreshData = async () => {
  await fetchDashboardData();
  useToast().success('Data refreshed successfully');
};

onMounted(async () => {
  await fetchDashboardData();
});
</script>