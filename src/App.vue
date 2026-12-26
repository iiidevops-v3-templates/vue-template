<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
</script>

<template>
  <main>
    <h1>Hello, {{ name || 'World' }}!</h1>
    <label for="name">Your name</label>
    <input id="name" v-model="name" maxlength="50">
  </main>
</template>

<style scoped>
main {
  font-family: system-ui, sans-serif;
  margin: 2rem;
}

input {
  margin-left: 0.5rem;
}
</style>
