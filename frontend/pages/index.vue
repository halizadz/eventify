<template>
  <div class="min-h-[80vh] flex flex-col justify-center">
    <div class="text-center mb-12">
      <h1 class="text-5xl font-bold text-gray-900 mb-4">
        Manage Your Events
        <span class="text-violet-600">Effortlessly</span>
      </h1>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Eventify helps you discover, join, and manage events all in one place.
        Perfect for students, professionals, and event organizers.
      </p>
    </div>
    
    <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <div class="bg-white p-8 rounded-xl shadow-lg">
        <div class="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
          <CalendarIcon class="w-6 h-6 text-violet-600" />
        </div>
        <h3 class="text-xl font-bold mb-2">Discover Events</h3>
        <p class="text-gray-600">Find events that match your interests and schedule.</p>
      </div>
      
      <div class="bg-white p-8 rounded-xl shadow-lg">
        <div class="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
          <UserGroupIcon class="w-6 h-6 text-violet-600" />
        </div>
        <h3 class="text-xl font-bold mb-2">Easy Registration</h3>
        <p class="text-gray-600">Join events with one click. Manage your registrations easily.</p>
      </div>
      
      <div class="bg-white p-8 rounded-xl shadow-lg">
        <div class="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
          <ChartBarIcon class="w-6 h-6 text-violet-600" />
        </div>
        <h3 class="text-xl font-bold mb-2">Track Participation</h3>
        <p class="text-gray-600">Keep track of all events you've joined and attended.</p>
      </div>
    </div>
    
    <div class="text-center mt-12">
      <NuxtLink
        to="/events"
        class="inline-flex items-center px-8 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 text-lg font-medium"
      >
        Browse Events
        <ArrowRightIcon class="w-5 h-5 ml-2" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { 
  CalendarIcon, 
  UserGroupIcon, 
  ChartBarIcon,
  ArrowRightIcon 
} from '@heroicons/vue/24/outline';
</script>