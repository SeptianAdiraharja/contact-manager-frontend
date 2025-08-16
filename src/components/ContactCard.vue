<template>
  <div class="bg-white border rounded-xl p-4 shadow-sm flex items-start justify-between">
    <div>
      <h3 class="font-semibold text-gray-900">{{ contact.name }}</h3>
      <p class="text-sm text-gray-600" v-if="contact.email">{{ contact.email }}</p>
      <p class="text-sm text-gray-600" v-if="contact.phone">{{ contact.phone }}</p>
      <p class="text-xs text-gray-500 mt-2" v-if="contact.notes">{{ contact.notes }}</p>
    </div>
    <div class="flex gap-2">
      <button class="px-3 py-1.5 rounded-lg border hover:bg-gray-50" @click="$emit('edit', contact)">Edit</button>
      <button class="px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700" @click="$emit('delete', contact)">Hapus</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ contact: { type: Object, required: true } })
defineEmits(['edit','delete'])
</script>
