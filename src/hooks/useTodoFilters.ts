import type { Todo } from '@/interfaces/todo.interface';
import { computed, ref } from 'vue';

export function useTodoFilters(todos: () => Todo[]) {
  const statusFilter = ref('all');
  const userFilter = ref('all');
  const searchQuery = ref('');

  const filteredTodos = computed(() => {
    let result = [...todos()];

    // Status filter
    if (statusFilter.value === 'completed') {
      result = result.filter((todo) => todo.completed);
    } else if (statusFilter.value === 'uncompleted') {
      result = result.filter((todo) => !todo.completed);
    }

    // User filter
    if (userFilter.value !== 'all') {
      result = result.filter((todo) => todo.userId === Number(userFilter.value));
    }

    // Search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      result = result.filter((todo) => todo.title.toLowerCase().includes(query));
    }

    return result;
  });

  const resetFilters = () => {
    statusFilter.value = 'all';
    userFilter.value = 'all';
    searchQuery.value = '';
  };

  return {
    statusFilter,
    userFilter,
    searchQuery,
    filteredTodos,
    resetFilters,
  };
}
