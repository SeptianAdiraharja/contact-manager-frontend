import { defineStore } from 'pinia'
import { listContacts, createContact, updateContact, deleteContact } from '@/services/contacts.service'

export const useContactsStore = defineStore('contacts', {
  state: () => ({
    items: [],
    loading: false,
    query: '',
  }),
  actions: {
    async fetch() {
      this.loading = true
      try {
        this.items = await listContacts(this.query)
      } finally {
        this.loading = false
      }
    },
    async add(form) {
      const created = await createContact(form)
      this.items.unshift(created)
      return created
    },
    async edit(id, form) {
      const updated = await updateContact(id, form)
      const idx = this.items.findIndex(i => i.id === id)
      if (idx !== -1) this.items[idx] = updated
      return updated
    },
    async remove(id) {
      await deleteContact(id)
      this.items = this.items.filter(i => i.id !== id)
    }
  }
})
