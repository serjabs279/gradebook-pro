<template>
  <div class="track-details-container">
    <header class="track-details-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ Admin / SHS / {{ trackName }}</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back to Tracks</button>
      </nav>
    </header>

    <main class="track-details-main">
      <h2 class="page-heading">{{ trackName }} Track Strands</h2>
      <div class="strands-grid">
        <div v-for="strand in strands" :key="strand.code" class="strand-card">
          <div class="card-content">
            <h3 class="strand-name">{{ strand.name }}</h3>
            <p class="strand-description">{{ strand.description }}</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { shsSubjects } from '../data/shsSubjects.js';

const route = useRoute();
const router = useRouter();

const trackName = computed(() => {
  const name = route.params.trackName;
  return name.charAt(0).toUpperCase() + name.slice(1);
});

const strands = computed(() => {
  const track = trackName.value;
  return Object.values(shsSubjects)
    .filter(subject => subject.track.toLowerCase() === track.toLowerCase())
    .map(subject => ({ 
      code: subject.code, 
      name: subject.name, 
      description: subject.description || 'No description available.'
    }));
});

const goBack = () => {
  router.push('/admin/shs');
};
</script>

<style scoped>
.track-details-container { min-height: 100vh; background-color: var(--background-color); }
.track-details-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; text-transform: capitalize; }
.back-btn { background-color: var(--secondary-color); }

.track-details-main { padding: var(--spacing-xl); max-width: 1400px; margin: 0 auto; }
.page-heading { font-size: 1.75rem; font-weight: 600; color: var(--font-color); margin-bottom: var(--spacing-xl); text-align: center; text-transform: capitalize; }

.strands-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: var(--spacing-xl); }

.strand-card {
  background-color: var(--white-color);
  border-radius: var(--border-radius-lg);
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;
}

.strand-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.08);
}

.card-content { padding: var(--spacing-xl); }

.strand-name {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--primary-color-dark);
  margin-bottom: var(--spacing-md);
}

.strand-description {
  font-size: 1rem;
  color: #555;
  line-height: 1.6;
}
</style>
