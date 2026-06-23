<script setup lang="ts">
import type { User } from '@/interfaces/user.interface';

interface Props {
  user: User | null;
}

defineProps<Props>();
</script>

<template>
  <div v-if="user" class="user-info">
    <h2>User Information</h2>
    <p><strong>Name:</strong> {{ user.name }}</p>
    <p><strong>Username:</strong> {{ user.username }}</p>
    <p><strong>Email:</strong> {{ user.email }}</p>
    <p><strong>Phone:</strong> {{ user.phone }}</p>
    <p><strong>Website:</strong> {{ user.website }}</p>
  </div>
</template>

<style scoped>
.user-info {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
  border: 1px solid #ddd;
}

.user-info h2 {
  margin-top: 0;
  color: #333;
}

.user-info p {
  margin: 10px 0;
  color: #555;
}
</style>
