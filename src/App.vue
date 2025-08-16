<template>
  <div>
    <header class="bg-white border-b">
      <div class="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold">Contact Manager</h1>
        <nav class="text-sm text-gray-600">
          <RouterLink to="/contacts" class="hover:text-gray-900">Contacts</RouterLink>
        </nav>
      </div>
    </header>
    <main class="max-w-5xl mx-auto px-4 py-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
</script>
