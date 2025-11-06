<!-- The template section defines the HTML structure of the component. -->
<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal card">
      <header class="modal-header">
        <h3>Login to Your Account</h3>
        <button @click="$emit('close')" class="close-btn">&times;</button>
      </header>
      <section class="modal-body">
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="username">Username</label>
            <input type="text" id="username" v-model="username" placeholder="Enter your username" required>
          </div>
          <div class="form-group">
            <label for="role">Role</label>
            <select id="role" v-model="role" required>
              <option value="admin">Admin</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <p v-if="error" class="error-message">{{ error }}</p>
          <button type="submit" class="button submit-btn">Login</button>
        </form>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { users } from '../data/credentials.js';

const props = defineProps({
  initialRole: {
    type: String,
    required: true,
  },
});

const username = ref('');
const role = ref('teacher');
const error = ref('');
const router = useRouter();

defineEmits(['close']);

onMounted(() => {
  console.log(`[Debug] LoginModal.vue: Component mounted. Initial role received: ${props.initialRole}`);
  role.value = props.initialRole;
});

const handleLogin = () => {
  console.log(`[Debug] LoginModal.vue: Login attempt with username: '${username.value}' and role: '${role.value}'`);
  const expectedRole = users[username.value];

  if (expectedRole && expectedRole === role.value) {
    console.log(`[Debug] LoginModal.vue: Login successful. Navigating to /${role.value}...`);
    if (role.value === 'admin') {
      router.push('/admin');
    } else {
      router.push('/teacher');
    }
  } else {
    console.error(`[Debug] LoginModal.vue: Login failed. Invalid username or role.`);
    error.value = 'Invalid username or role.';
  }
};
</script>

<!-- Style section updated for consistent padding and margins. -->
<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  width: 90%;
  max-width: 420px;
  padding: 0;
  overflow: hidden;
}

.error-message {
  color: var(--danger-color);
  margin-bottom: var(--spacing-md);
}

/* Increased header padding for more vertical space. */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg) var(--spacing-xl);
  background-color: #f9f9f9;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--font-color);
}

.close-btn {
  border: none;
  background: none;
  font-size: 2rem;
  cursor: pointer;
  color: #aaa;
  transition: color 0.2s;
}

.close-btn:hover {
  color: var(--danger-color);
}

/* Increased body padding to give content more room to breathe. */
.modal-body {
  padding: var(--spacing-xl);
}

/* Increased margin-bottom for better separation between form fields. */
.form-group {
  margin-bottom: var(--spacing-lg);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 500;
  color: #555;
}

.form-group input,
.form-group select {
  width: 100%;
  box-sizing: border-box;
  padding: var(--spacing-md);
  border: 1px solid #ccc;
  border-radius: var(--border-radius-md);
  font-family: var(--font-family);
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.3);
}

/* Added top margin to separate the button from the last form field. */
.submit-btn {
  width: 100%;
  padding-top: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  font-size: 1.1rem;
  margin-top: var(--spacing-lg);
}
</style>
