<script setup lang="ts">
interface Props {
  message: string;
}

defineProps<Props>();
</script>

<template>
  <div v-if="message" class="error-message">
    {{ message }}
  </div>
</template>

<style scoped>
.error-message {
  color: #f44336;
  margin-top: 15px;
  text-align: center;
  font-weight: bold;
}
</style>
