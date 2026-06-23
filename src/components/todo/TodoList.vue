<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useFavorites } from '../../hooks/useFavorites.ts';
import { useTodoFilters } from '../../hooks/useTodoFilters.ts';
import { useTodoService } from '../../services/todoService';
import CreateTodoForm from './CreateTodoForm.vue';
import TodoFilters from './TodoFilters.vue';
import TodoItem from './TodoItem.vue';

const { todos, fetchTodos, createTodo, getUserIds } = useTodoService();

const { statusFilter, userFilter, searchQuery, filteredTodos } = useTodoFilters(() => todos.value);
const { isFavorite, toggleFavorite, getFavorites, loadFavorites } = useFavorites();

const userIds = computed(() => getUserIds());

const displayTodos = computed(() => {
  if (statusFilter.value === 'favorites') {
    return filteredTodos.value.filter((todo) => getFavorites().includes(todo.id));
  }
  return filteredTodos.value;
});

const handleCreateTodo = async (userId: number, title: string) => {
  await createTodo(userId, title);
};

onMounted(async () => {
  if (todos.value.length === 0) {
    await fetchTodos();
  }

  loadFavorites();
});
</script>

<template>
  <div class="todo-container">
    <div class="todo-header">
      <h2>Todo List</h2>
    </div>

    <TodoFilters
      v-model:statusFilter="statusFilter"
      v-model:userFilter="userFilter"
      v-model:searchQuery="searchQuery"
      :userIds="userIds"
    />

    <CreateTodoForm @submit="handleCreateTodo" />

    <div class="todo-list">
      <div v-if="displayTodos.length === 0" class="no-results">No todos found</div>
      <TodoItem
        v-for="todo in displayTodos"
        :key="todo.id"
        :todo="todo"
        :isFavorite="isFavorite(todo.id)"
        @toggleFavorite="toggleFavorite"
      />
    </div>
  </div>
</template>

<style scoped>
.todo-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.todo-header {
  margin-bottom: 30px;
}

.todo-header h2 {
  margin: 0;
  color: #333;
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.no-results {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 16px;
}
</style>
