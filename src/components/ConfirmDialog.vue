<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center">
    <div class="absolute inset-0 bg-black/40"></div>
    <div class="relative bg-white rounded-2xl p-6 max-w-md w-full shadow-lg">
      <h3 class="text-lg font-semibold mb-2">{{ title }}</h3>
      <p class="text-sm text-gray-600 mb-4">
        <slot>{{ message }}</slot>
      </p>
      <div class="flex justify-end gap-2">
        <button class="px-4 py-2 rounded-lg border hover:bg-gray-50" @click="$emit('cancel')">Batal</button>
        <button class="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700" @click="$emit('confirm')">Ya, hapus</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  open: Boolean,
  title: { type: String, default: 'Konfirmasi' },
  message: { type: String, default: '' }
})
defineEmits(['cancel','confirm'])
</script>
