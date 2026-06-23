<script setup lang="ts">
interface Props {
  id: string;
  label: string;
  type?: string;
  modelValue: string;
  required?: boolean;
}

interface Emits {
  (e: 'update:modelValue', value: string): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};
</script>

<template>
  <div class="form-group">
    <label :for="id">{{ label }}:</label>
    <input :id="id" :type="type" :value="modelValue" @input="handleInput" :required="required" />
  </div>
</template>

<style scoped>
.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
}

.form-group input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}
</style>
