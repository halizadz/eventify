<template>
  <LayoutAdmin>
    <div class="max-w-4xl mx-auto">
      <div class="mb-8">
        <NuxtLink to="/admin/events" class="text-violet-600 hover:text-violet-700 flex items-center mb-4">
          ← Back to Events
        </NuxtLink>
        <h1 class="text-3xl font-bold text-gray-900">Edit Event</h1>
        <p class="text-gray-600">Update event details</p>
      </div>
      
      <div v-if="loading" class="flex justify-center py-12">
        <LoadingSpinner />
      </div>
      
      <div v-else-if="error" class="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
        {{ error }}
      </div>
      
      <form v-else @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Event Title *
            </label>
            <input
              v-model="form.title"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              placeholder="Enter event title"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Location *
            </label>
            <input
              v-model="form.location"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              placeholder="Enter event location"
            />
          </div>
        </div>
        
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Date *
            </label>
            <input
              v-model="form.date"
              type="date"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Time *
            </label>
            <input
              v-model="form.time"
              type="time"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            v-model="form.description"
            rows="4"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            placeholder="Describe your event..."
          ></textarea>
        </div>
        
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Maximum Participants
            </label>
            <input
              v-model.number="form.max_participants"
              type="number"
              min="1"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              placeholder="50"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              v-model="form.image_url"
              type="url"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
            />
            <p class="text-xs text-gray-500 mt-1">Leave empty for default image</p>
          </div>
        </div>
        
        <div v-if="form.image_url" class="mt-4">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Image Preview
          </label>
          <img
            :src="form.image_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'"
            alt="Event preview"
            class="h-48 w-full object-cover rounded-lg border"
          />
        </div>
        
        <div v-if="submitError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {{ submitError }}
        </div>
        
        <div class="flex justify-end space-x-4 pt-6 border-t">
          <NuxtLink
            to="/admin/events"
            class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
          >
            Cancel
          </NuxtLink>
          <button
            type="submit"
            :disabled="submitting"
            class="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submitting ? 'Updating...' : 'Update Event' }}
          </button>
        </div>
      </form>
    </div>
  </LayoutAdmin>
</template>

<script setup>
import LayoutAdmin from '~/layouts/admin.vue';

const route = useRoute();
const { get, put } = useApi();
const toast = useToast();

const loading = ref(true);
const submitting = ref(false);
const error = ref('');
const submitError = ref('');

const form = reactive({
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  max_participants: 50,
  image_url: ''
});

const fetchEvent = async () => {
  try {
    const response = await get(`/events/${route.params.id}`);
    const event = response.data;
    
    // Format date for input field (YYYY-MM-DD)
    const dateObj = new Date(event.date);
    const formattedDate = dateObj.toISOString().split('T')[0];
    
    // Format time for input field (HH:MM)
    const timeObj = new Date(`1970-01-01T${event.time}`);
    const formattedTime = timeObj.toTimeString().slice(0, 5);
    
    Object.assign(form, {
      title: event.title,
      description: event.description || '',
      date: formattedDate,
      time: formattedTime,
      location: event.location,
      max_participants: event.max_participants || 50,
      image_url: event.image_url || ''
    });
  } catch (err) {
    error.value = 'Failed to load event data';
    console.error('Error fetching event:', err);
  } finally {
    loading.value = false;
  }
};

const handleSubmit = async () => {
  if (submitting.value) return;
  
  // Validation
  if (!form.title || !form.date || !form.time || !form.location) {
    submitError.value = 'Please fill in all required fields';
    return;
  }
  
  submitting.value = true;
  submitError.value = '';
  
  try {
    await put(`/events/${route.params.id}`, form);
    toast.success('Event updated successfully!');
    navigateTo('/admin/events');
  } catch (err) {
    submitError.value = err.data?.message || 'Failed to update event';
    console.error('Error updating event:', err);
  } finally {
    submitting.value = false;
  }
};

onMounted(async () => {
  await fetchEvent();
});
</script>