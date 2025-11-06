<!-- The template section defines the HTML structure of the component. -->
<template>
  <div class="landing-container">
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">SRPHSi Gradebook Pro</h1>
        <p class="hero-subtitle">Effortless, Compliant, and Modern Grade Management for Educators.</p>
        <p class="hero-prompt">Select your role to get started:</p>
      </div>

      <div class="role-selection-wrapper">
        <!-- Admin Card -->
        <div class="role-card" @click="openLoginModal('admin')">
          <div class="icon-wrapper admin-icon">
            <!-- SVG Icon for Admin -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="40px" height="40px"><path d="M4 21a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.586a1 1 0 0 1 .707.293l4.414 4.414a1 1 0 0 1 .293.707V20a1 1 0 0 1-1 1H4zm4-12V5h-2v14h6V9h-4z"/><path d="M12.586 3.293a1 1 0 0 1 .707-.293H20a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V9.414a1 1 0 0 1 .293-.707l4.414-4.414zM14 9V5h-2v4h2z"/></svg>
          </div>
          <h2 class="role-title">Admin</h2>
          <p class="role-description">Manage classes, students, and system settings.</p>
        </div>

        <!-- Teacher Card -->
        <div class="role-card" @click="openLoginModal('teacher')">
          <div class="icon-wrapper teacher-icon">
            <!-- SVG Icon for Teacher -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="40px" height="40px"><path d="M12 12a5 5 0 0 1-5-5 5 5 0 0 1 5-5 5 5 0 0 1 5 5 5 5 0 0 1-5 5zM12 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <h2 class="role-title">Teacher</h2>
          <p class="role-description">Input grades, view class rosters, and track student progress.</p>
        </div>
      </div>
    </div>
    <footer class="footer">
      <p>&copy; 2025 SERJABS Gradebook Pro. All Rights Reserved.</p>
    </footer>

    <LoginModal 
      v-if="isLoginModalOpen" 
      :initialRole="selectedRole" 
      @close="isLoginModalOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import LoginModal from '../components/LoginModal.vue';

onMounted(() => {
  console.log('[Debug] LandingPage.vue: Component has been mounted.');
});

const isLoginModalOpen = ref(false);
const selectedRole = ref('teacher');

const openLoginModal = (role) => {
  console.log(`[Debug] LandingPage.vue: Role selected - ${role}. Opening login modal.`);
  selectedRole.value = role;
  isLoginModalOpen.value = true;
};
</script>

<style scoped>
.landing-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: var(--spacing-xl);
  /* Beautiful Gradient Background */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: var(--white-color);
}

.hero-section {
  text-align: center;
  max-width: 900px;
}

.hero-content {
  margin-bottom: var(--spacing-xl);
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  text-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  margin-bottom: var(--spacing-md);
}

.hero-subtitle {
  font-size: 1.5rem;
  max-width: 600px;
  margin: 0 auto var(--spacing-lg);
  opacity: 0.9;
}

.hero-prompt {
  font-size: 1.1rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
}

.role-selection-wrapper {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-xl);
}

.role-card {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  text-align: center;
  width: 300px;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: transform 0.3s ease, background-color 0.3s ease;
}

.role-card:hover {
  transform: translateY(-10px);
  background-color: rgba(255, 255, 255, 0.2);
}

.icon-wrapper {
  margin: 0 auto var(--spacing-lg);
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.admin-icon {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-color-dark));
}

.teacher-icon {
  background: linear-gradient(135deg, var(--secondary-color), #059669); /* Darker green */
}

.role-title {
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
  color: var(--white-color);
}

.role-description {
  font-size: 1rem;
  opacity: 0.8;
}

.footer {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: var(--spacing-md);
  text-align: center;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
}
</style>
