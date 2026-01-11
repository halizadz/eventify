<template>
  <LayoutAdmin>
    <div class="max-w-4xl mx-auto">
      <div class="mb-8">
        <NuxtLink to="/admin/events" class="text-violet-600 hover:text-violet-700 flex items-center mb-4">
          ← Back to Events
        </NuxtLink>
        <h1 class="text-3xl font-bold text-gray-900">Create New Event</h1>
        <p class="text-gray-600">Add a new event to the platform</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-lg p-8 space-y-6">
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
              placeholder="Tech Conference 2024"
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
              placeholder="Jakarta Convention Center"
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
              :min="minDate"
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
            Description *
          </label>
          <textarea
            v-model="form.description"
            rows="4"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            placeholder="Describe your event in detail..."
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
              placeholder="https://images.unsplash.com/photo-..."
            />
            <p class="text-xs text-gray-500 mt-1">Optional. Leave empty for default image.</p>
          </div>
        </div>
        
        <div v-if="previewUrl" class="mt-4">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Image Preview
          </label>
          <img
            :src="previewUrl"
            alt="Event preview"
            class="h-48 w-full object-cover rounded-lg border"
            @error="handleImageError"
          />
        </div>
        
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {{ error }}
        </div>
        
        <div class="flex justify-end space-x-4 pt-6 border-t">
          <button
            type="button"
            @click="resetForm"
            class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
          >
            Reset
          </button>
          <button
            type="submit"
            :disabled="submitting"
            class="px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submitting ? 'Creating...' : 'Create Event' }}
          </button>
        </div>
      </form>
    </div>
  </LayoutAdmin>
</template>

<script setup>
import LayoutAdmin from '~/layouts/admin.vue';

definePageMeta({
  layout: 'admin',
  middleware: 'auth'
});

const { post } = useApi();
const toast = useToast();

const submitting = ref(false);
const error = ref('');

const minDate = computed(() => {
  const today = new Date();
  return today.toISOString().split('T')[0];
});

const form = reactive({
  title: '',
  description: '',
  date: minDate.value,
  time: '09:00',
  location: '',
  max_participants: 50,
  image_url: ''
});

const previewUrl = computed(() => {
  if (form.image_url && form.image_url.startsWith('http')) {
    return form.image_url;
  }
  return form.image_url ? null : 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400';
});

const handleImageError = () => {
  // If image fails to load, show default
  form.image_url = '';
};

const resetForm = () => {
  Object.assign(form, {
    title: '',
    description: '',
    date: minDate.value,
    time: '09:00',
    location: '',
    max_participants: 50,
    image_url: ''
  });
  error.value = '';
};

const handleSubmit = async () => {
  if (submitting.value) return;
  
  // Validation
  if (!form.title || !form.description || !form.date || !form.time || !form.location) {
    error.value = 'Please fill in all required fields';
    return;
  }
  
  submitting.value = true;
  error.value = '';
  
  try {
    await post('/events', {
      ...form,
      image_url: form.image_url || null
    });
    toast.success('Event created successfully!');
    navigateTo('/admin/events');
  } catch (err) {
    error.value = err.data?.message || 'Failed to create event';
    console.error('Error creating event:', err);
  } finally {
    submitting.value = false;
  }
};
</script>