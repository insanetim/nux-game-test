import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../pages/LoginPage.vue';
import MainPage from '../pages/MainPage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/main',
      name: 'main',
      component: MainPage,
      meta: { requiresAuth: true },
    },
  ],
});

// Session-based authentication state (no localStorage persistence)
let isAuthenticated = false;

export const setAuthenticated = (value: boolean) => {
  isAuthenticated = value;
};

export const getAuthenticated = () => isAuthenticated;

// Navigation guard to protect routes
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login');
  } else if (to.path === '/login' && isAuthenticated) {
    next('/main');
  } else {
    next();
  }
});

export default router;
