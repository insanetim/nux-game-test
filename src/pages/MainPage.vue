<script setup lang="ts">
import AppHeader from '@/components/shared/AppHeader.vue';
import { useRouter } from 'vue-router';
import TodoList from '../components/todo/TodoList.vue';
import UserInfo from '../components/auth/UserInfo.vue';
import { setAuthenticated } from '../router';
import { useAuthService } from '../services/authService';

const router = useRouter();
const { currentUser, logout } = useAuthService();

const handleLogout = () => {
  logout();
  setAuthenticated(false);
  router.push('/');
};
</script>

<template>
  <div>
    <AppHeader @logout="handleLogout" />
    <div class="main-container">
      <UserInfo :user="currentUser" />
      <TodoList />
    </div>
  </div>
</template>

<style scoped>
.main-container {
  max-width: 1200px;
  margin: 50px auto;
  padding: 20px;
}
</style>
