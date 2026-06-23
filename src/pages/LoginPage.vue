<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import ErrorMessage from '../components/shared/ErrorMessage.vue';
import InputField from '../components/shared/InputField.vue';
import { setAuthenticated } from '../router';
import { useAuthService } from '../services/authService';
import { ValidationService } from '../services/validationService';

const router = useRouter();
const { login } = useAuthService();

const username = ref('');
const phone = ref('');
const errorMessage = ref('');
const isLoading = ref(false);

const handleUsernameInput = (value: string) => {
  username.value = ValidationService.sanitizeUsername(value);
  errorMessage.value = '';
};

const handlePhoneInput = (value: string) => {
  phone.value = ValidationService.sanitizePhone(value);
  errorMessage.value = '';
};

const handleLogin = async () => {
  if (
    !ValidationService.validateUsername(username.value) ||
    !ValidationService.validatePhone(phone.value)
  ) {
    errorMessage.value = 'Invalid input';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  try {
    const user = await login(username.value, phone.value);

    if (user) {
      setAuthenticated(true);
      router.push('/main');
    } else {
      errorMessage.value = 'login error';
    }
  } catch (error) {
    console.error('Login error:', error);
    errorMessage.value = 'login error';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <InputField
        id="username"
        label="Username"
        type="text"
        v-model="username"
        @update:modelValue="handleUsernameInput"
        required
      />
      <InputField
        id="phone"
        label="Phone number"
        type="tel"
        v-model="phone"
        @update:modelValue="handlePhoneInput"
        required
      />
      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Loading...' : 'Login' }}
      </button>
    </form>
    <ErrorMessage :message="errorMessage" />
  </div>
</template>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 100px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}

button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}
</style>
