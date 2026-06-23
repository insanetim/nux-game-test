<template>
  <div class="create-todo">
    <h3>Create Todo</h3>
    <div class="create-form">
      <input type="number" v-model="userId" placeholder="User ID" min="1" />
      <input type="text" v-model="title" placeholder="Title" />
      <button @click="handleSubmit" :disabled="isCreating || !isValid">
        {{ isCreating ? 'Adding...' : 'Add' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Emits {
  (e: 'submit', userId: number, title: string): void;
}

const emit = defineEmits<Emits>();

const userId = ref('');
const title = ref('');
const isCreating = ref(false);

const isValid = computed(() => {
  return userId.value && title.value;
});

const handleSubmit = async () => {
  if (!isValid.value) return;

  isCreating.value = true;
  const userIdNum = Number(userId.value);
  const titleValue = title.value;

  emit('submit', userIdNum, titleValue);

  userId.value = '';
  title.value = '';
  isCreating.value = false;
};
</script>

<style scoped>
.create-todo {
  margin-bottom: 30px;
  padding: 20px;
  background-color: #e8f5e9;
  border-radius: 8px;
}

.create-todo h3 {
  margin: 0 0 15px 0;
  color: #333;
}

.create-form {
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: 15px;
  align-items: center;
}

.create-form input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.create-form button {
  padding: 10px 20px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.create-form button:hover:not(:disabled) {
  background-color: #45a049;
}

.create-form button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .create-form {
    grid-template-columns: 1fr;
  }
}
</style>
