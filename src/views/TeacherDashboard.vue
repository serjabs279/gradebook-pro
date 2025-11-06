<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ Teacher Dashboard</span>
      </div>
      <nav>
        <button @click="logout" class="button logout-btn">Logout</button>
      </nav>
    </header>

    <main class="dashboard-main">
      <h2 class="welcome-message">Select a Level to Manage Subjects</h2>
      <div class="actions-grid">
        <!-- JHS Subjects Card -->
        <div class="action-card" @click="navigateTo('/teacher/jhs')">
          <div class="icon-wrapper jhs-icon">
            <!-- JHS Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="48px" height="48px"><path d="M12 3L1 9l11 6 9-4.5V12h-2V10l-7 3.5-9-4.5 9-5 9 4.5v3.09c.33-.05.66-.09 1-.09V9L12 3zm0 8.5L6.5 8 12 5.5 17.5 8 12 11.5zM21 14v4h-4v-4h4zm-2 2h-2v-2h2v2zm-2 4a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8z"/></svg>
          </div>
          <h2 class="action-title">Junior High School</h2>
          <p class="action-description">View assigned subjects and manage student grades.</p>
        </div>

        <!-- SHS Subjects Card -->
        <div class="action-card" @click="navigateTo('/teacher/shs')">
          <div class="icon-wrapper shs-icon">
            <!-- SHS Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="48px" height="48px"><path d="M22 9L12 4 2 9v9h20V9zM12 6.33L19.36 10H4.64L12 6.33zM4 11h7v5H4v-5zm9 5h7v-5h-7v5z"/></svg>
          </div>
          <h2 class="action-title">Senior High School</h2>
          <p class="action-description">View assigned subjects and manage student grades.</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const logout = () => {
  router.push('/');
};

const navigateTo = (path) => {
  router.push(path);
};
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background-color: var(--background-color);
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-xl);
  background-color: var(--white-color);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.header-title {
  display: flex;
  align-items: baseline;
}

.app-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
}

.page-title {
  font-size: 1.25rem;
  color: var(--font-color);
  margin-left: var(--spacing-sm);
  font-weight: 500;
}

.logout-btn {
  background: var(--danger-color);
  box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4);
}

.logout-btn:hover {
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.5);
}

.dashboard-main {
  padding: var(--spacing-xl);
}

.welcome-message {
  text-align: center;
  font-size: 1.75rem;
  font-weight: 500;
  color: var(--font-color);
  margin-bottom: var(--spacing-xl);
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--spacing-xl);
  max-width: 800px;
  margin: 0 auto;
}

.action-card {
  background-color: var(--white-color);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05);
}

.action-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.08);
}

.icon-wrapper {
  margin: 0 auto var(--spacing-lg);
  width: 90px;
  height: 90px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--white-color);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.jhs-icon {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-color-dark));
}

.shs-icon {
  background: linear-gradient(135deg, var(--secondary-color), #059669);
}

.action-title {
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
  color: var(--font-color);
}

.action-description {
  font-size: 1rem;
  color: #6B7280;
  line-height: 1.5;
}
</style>
