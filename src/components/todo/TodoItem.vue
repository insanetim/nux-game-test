<script setup lang="ts">
import type { Todo } from '@/interfaces/todo.interface';

interface Props {
  todo: Todo;
  isFavorite: boolean;
}

defineProps<Props>();
defineEmits<{
  toggleFavorite: [id: number];
}>();
</script>

<template>
  <div class="todo-item" :class="{ completed: todo.completed, favorite: isFavorite }">
    <div class="todo-content">
      <span class="todo-id">{{ todo.id }}</span>
      <span class="todo-title">{{ todo.title }}</span>
      <span class="todo-user">User: {{ todo.userId }}</span>
      <span class="todo-status" :class="todo.completed ? 'completed' : 'uncompleted'">
        {{ todo.completed ? 'Completed' : 'Uncompleted' }}
      </span>
    </div>
    <button
      @click="$emit('toggleFavorite', todo.id)"
      class="favorite-btn"
      :class="{ active: isFavorite }"
    >
      {{ isFavorite ? '★' : '☆' }}
    </button>
  </div>
</template>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.todo-item.completed {
  background-color: #f9f9f9;
  opacity: 0.7;
}

.todo-item.favorite {
  border-color: #ffc107;
  background-color: #fff9e6;
}

.todo-content {
  display: grid;
  grid-template-columns: auto 2fr auto auto;
  gap: 15px;
  align-items: center;
  flex: 1;
}

.todo-id {
  font-weight: bold;
  color: #666;
  min-width: 40px;
}

.todo-title {
  color: #333;
  word-break: break-word;
}

.todo-user {
  color: #777;
  font-size: 13px;
  white-space: nowrap;
}

.todo-status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.todo-status.completed {
  background-color: #4caf50;
  color: white;
}

.todo-status.uncompleted {
  background-color: #ff9800;
  color: white;
}

.favorite-btn {
  padding: 8px 12px;
  background-color: transparent;
  border: 2px solid #ffc107;
  border-radius: 4px;
  cursor: pointer;
  font-size: 20px;
  color: #ffc107;
  transition: all 0.3s ease;
  min-width: 40px;
}

.favorite-btn:hover {
  background-color: #ffc107;
  color: white;
}

.favorite-btn.active {
  background-color: #ffc107;
  color: white;
}

@media (min-width: 769px) {
  .favorite-btn {
    margin-left: 20px;
  }
}

@media (max-width: 768px) {
  .todo-content {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .todo-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .favorite-btn {
    width: 100%;
  }
}
</style>
