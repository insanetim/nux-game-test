<script setup lang="ts">
interface Emits {
  (e: 'logout'): void;
}

const emit = defineEmits<Emits>();

const handleLogout = () => {
  emit('logout');
};
</script>

<template>
  <header class="header">
    <div class="header-content">
      <h1>My App</h1>
      <button @click="handleLogout" class="logout-button">Logout</button>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: #333;
  color: white;
  padding: 15px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  margin: 0;
  font-size: 24px;
}

.logout-button {
  padding: 8px 16px;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.logout-button:hover {
  background-color: #da190b;
}
</style>
