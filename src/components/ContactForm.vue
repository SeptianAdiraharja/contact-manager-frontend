<template>
  <form @submit.prevent="onSubmit" class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700">Nama</label>
      <input v-model.trim="form.name" required type="text" class="mt-1 block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"/>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Email</label>
        <input v-model.trim="form.email" type="email" class="mt-1 block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"/>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Telepon</label>
        <input v-model.trim="form.phone" type="text" class="mt-1 block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"/>
      </div>
    </div>
    <div>
      <label class="block text-sm font-medium text-gray-700">Catatan</label>
      <textarea v-model.trim="form.notes" rows="3" class="mt-1 block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"/>
    </div>

    <div class="flex items-center gap-2">
      <button type="submit" class="inline-flex items-center px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50">
        {{ submitText }}
      </button>
      <button type="button" class="px-4 py-2 rounded-lg border hover:bg-gray-50" @click="$emit('cancel')">Batal</button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watchEffect } from 'vue'

const props = defineProps({
  modelValue: { type: Object, default: () => ({ name: '', email: '', phone: '', notes: '' }) },
  submitText: { type: String, default: 'Simpan' }
})
const emit = defineEmits(['update:modelValue','submit','cancel'])

const form = reactive({ name: '', email: '', phone: '', notes: '' })

watchEffect(() => {
  Object.assign(form, props.modelValue || { name: '', email: '', phone: '', notes: '' })
})

function onSubmit() {
  emit('submit', { ...form })
}
</script>
