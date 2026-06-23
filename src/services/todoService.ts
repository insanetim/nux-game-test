import { ref } from 'vue';
import type { Todo } from '@/interfaces/todo.interface';
import { API_URLS } from '@/constants';

const todos = ref<Todo[]>([]);

export function useTodoService() {
  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URLS.TODOS);
      todos.value = await response.json();
      return todos.value;
    } catch (error) {
      console.error('Failed to fetch todos:', error);
      throw error;
    }
  };

  const getTodos = () => todos.value;

  const createTodo = async (userId: number, title: string) => {
    try {
      const response = await fetch(API_URLS.TODOS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          title,
          completed: false,
        }),
      });

      const newTodo = await response.json();
      todos.value.unshift(newTodo);
      return newTodo;
    } catch (error) {
      console.error('Failed to create todo:', error);
      return null;
    }
  };

  const getUserIds = () => {
    const uniqueIds = [...new Set(todos.value.map((todo) => todo.userId))];
    return uniqueIds.sort((a, b) => a - b);
  };

  return {
    todos,
    fetchTodos,
    getTodos,
    createTodo,
    getUserIds,
  };
}
