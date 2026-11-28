
<script setup>
import { useManagementStore } from '../stores/management'

const store = useManagementStore()
</script>

<template>
  <div aria-live="polite">
    <p v-if="store.loading">Loading...</p>
    <p v-if="store.message" class="success">
      {{ store.message }}
    </p>
    <p v-if="store.error" class="error" role="alert">
      {{ store.error }}
    </p>
  </div>
</template>

<style scoped>
.success {
  color: green;
}

.error {
  color: #b91c1c;
}
</style>