const KEY = 'cm_contacts_v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}
function save(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export async function listContacts(q = '') {
  const data = load()
  if (!q) return data
  const s = q.toLowerCase()
  return data.filter(
    c =>
      c.name.toLowerCase().includes(s) ||
      (c.email && c.email.toLowerCase().includes(s)) ||
      (c.phone && c.phone.toLowerCase().includes(s))
  )
}

export async function createContact(payload) {
  const data = load()
  const id = crypto.randomUUID()
  const now = new Date().toISOString()
  const item = { id, name: payload.name, email: payload.email || '', phone: payload.phone || '', notes: payload.notes || '', created_at: now, updated_at: now }
  data.unshift(item)
  save(data)
  return item
}

export async function updateContact(id, payload) {
  const data = load()
  const idx = data.findIndex(c => c.id === id)
  if (idx === -1) throw new Error('Not found')
  data[idx] = { ...data[idx], ...payload, updated_at: new Date().toISOString() }
  save(data)
  return data[idx]
}

export async function deleteContact(id) {
  const data = load()
  const next = data.filter(c => c.id !== id)
  save(next)
  return true
}

export async function getContact(id) {
  const data = load()
  return data.find(c => c.id === id) || null
}
