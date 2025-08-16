<template>
  <section class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div class="flex-1">
        <label class="sr-only">Cari</label>
        <input
          v-model="store.query"
          @input="onSearch"
          type="text"
          placeholder="Cari nama, email, telepon..."
          class="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>
      <div class="flex gap-2">
        <button class="px-4 py-2 rounded-lg border hover:bg-gray-50" @click="seedDemo">Seed contoh</button>
        <button class="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700" @click="openCreate">+ Tambah Kontak</button>
      </div>
    </div>

    <div v-if="store.loading" class="text-sm text-gray-500">Memuat...</div>

    <div v-else-if="!store.items.length" class="text-sm text-gray-500 border rounded-lg p-6 bg-white">
      Belum ada kontak. Klik <b>+ Tambah Kontak</b> untuk membuat.
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <ContactCard
        v-for="c in paged"
        :key="c.id"
        :contact="c"
        @edit="openEdit"
        @delete="askDelete"
      />
    </div>

    <!-- Pagination sederhana -->
    <div v-if="store.items.length" class="flex items-center justify-center gap-2">
      <button :disabled="page===1" class="px-3 py-1 rounded border disabled:opacity-40" @click="page--">Prev</button>
      <span class="text-sm">Halaman {{ page }} / {{ totalPages }}</span>
      <button :disabled="page===totalPages" class="px-3 py-1 rounded border disabled:opacity-40" @click="page++">Next</button>
    </div>

    <!-- Drawer / Modal Form -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center">
      <div class="absolute inset-0 bg-black/40" @click="closeModal"></div>
      <div class="relative bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-semibold mb-4">{{ editing ? 'Edit Kontak' : 'Tambah Kontak' }}</h3>
        <ContactForm
          :model-value="current"
          :submit-text="editing ? 'Update' : 'Simpan'"
          @submit="onSubmit"
          @cancel="closeModal"
        />
      </div>
    </div>

    <ConfirmDialog
      :open="confirmOpen"
      title="Hapus kontak?"
      :message="`Kontak ${toDelete?.name || ''} akan dihapus permanen.`"
      @cancel="confirmOpen=false"
      @confirm="doDelete"
    />
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useContactsStore } from '@/stores/contacts'
import ContactCard from '@/components/ContactCard.vue'
import ContactForm from '@/components/ContactForm.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

const store = useContactsStore()
const modalOpen = ref(false)
const confirmOpen = ref(false)
const editing = ref(false)
const current = ref({ name:'', email:'', phone:'', notes:'' })
const toDelete = ref(null)

const page = ref(1)
const perPage = 9
const totalPages = computed(() => Math.max(1, Math.ceil(store.items.length / perPage)))
const paged = computed(() => {
  const start = (page.value - 1) * perPage
  return store.items.slice(start, start + perPage)
})

watch(() => store.query, () => { page.value = 1 })

onMounted(() => store.fetch())

function onSearch() {
  store.fetch()
}

function openCreate() {
  editing.value = false
  current.value = { name:'', email:'', phone:'', notes:'' }
  modalOpen.value = true
}
function openEdit(item) {
  editing.value = true
  current.value = { id: item.id, name: item.name, email: item.email, phone: item.phone, notes: item.notes }
  modalOpen.value = true
}
function closeModal() {
  modalOpen.value = false
}

async function onSubmit(form) {
  if (!form.name?.trim()) return
  if (editing.value) {
    await store.edit(current.value.id, form)
  } else {
    await store.add(form)
  }
  modalOpen.value = false
}

function askDelete(item) {
  toDelete.value = item
  confirmOpen.value = true
}
async function doDelete() {
  if (toDelete.value) {
    await store.remove(toDelete.value.id)
  }
  confirmOpen.value = false
  toDelete.value = null
}

function seedDemo() {
  const samples = [
    { name:'Budi Santoso', email:'budi@example.com', phone:'0812-3456-7890', notes:'Client A' },
    { name:'Siti Aminah', email:'siti@example.com', phone:'0821-1111-2222', notes:'Prospek' },
    { name:'Bagus Pratama', email:'bagus@example.com', phone:'0852-9999-8888', notes:'Follow-up minggu depan' },
  ]
  samples.forEach(s => store.add(s))
}
</script>
