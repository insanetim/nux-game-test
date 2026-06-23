<script setup lang="ts">
interface Props {
  statusFilter: string;
  userFilter: string;
  searchQuery: string;
  userIds: number[];
}

interface Emits {
  (e: 'update:statusFilter', value: string): void;
  (e: 'update:userFilter', value: string): void;
  (e: 'update:searchQuery', value: string): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();
</script>

<template>
  <div class="filters">
    <div class="filter-group">
      <label for="statusFilter">Status:</label>
      <select
        id="statusFilter"
        :value="statusFilter"
        @change="emit('update:statusFilter', ($event.target as HTMLSelectElement).value)"
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="uncompleted">Uncompleted</option>
        <option value="favorites">Favorites</option>
      </select>
    </div>

    <div class="filter-group">
      <label for="userFilter">User ID:</label>
      <select
        id="userFilter"
        :value="userFilter"
        @change="emit('update:userFilter', ($event.target as HTMLSelectElement).value)"
      >
        <option value="all">All Users</option>
        <option v-for="userId in userIds" :key="userId" :value="userId">
          {{ userId }}
        </option>
      </select>
    </div>

    <div class="filter-group search-group">
      <label for="searchInput">Search:</label>
      <input
        id="searchInput"
        type="text"
        :value="searchQuery"
        @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
        placeholder="Search by title..."
      />
    </div>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;
}

.filter-group {
  display: flex;
  flex-direction: column;
}

.filter-group label {
  margin-bottom: 8px;
  font-weight: 600;
  color: #555;
}

.filter-group select,
.filter-group input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.search-group input {
  width: 100%;
}
</style>
