import { API_URLS } from '@/constants';
import type { User } from '@/interfaces/user.interface';
import { ref } from 'vue';

const users = ref<User[]>([]);
const currentUser = ref<User | null>(null);

export function useAuthService() {
  const fetchUsers = async () => {
    try {
      const response = await fetch(API_URLS.USERS);
      users.value = await response.json();
    } catch (error) {
      console.error('Failed to fetch users:', error);
      throw error;
    }
  };

  const validateCredentials = (username: string, phone: string): User | null => {
    return (
      users.value.find(
        (user) => user.username.toLowerCase() === username.toLowerCase() && user.phone === phone,
      ) || null
    );
  };

  const login = async (username: string, phone: string): Promise<User | null> => {
    try {
      await fetchUsers();
      const user = validateCredentials(username, phone);
      if (user) {
        currentUser.value = user;
      }
      return user;
    } catch (error) {
      return null;
    }
  };

  const getCurrentUser = () => currentUser.value;

  const logout = () => {
    currentUser.value = null;
  };

  return {
    currentUser,
    login,
    getCurrentUser,
    logout,
  };
}
