<template>
  <div class="subjects-container">
    <header class="subjects-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ SHS Subjects</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back</button>
      </nav>
    </header>

    <main class="subjects-main">
      <div class="filter-controls">
        <!-- Strand Filter -->
        <div class="form-group">
          <label for="strand-select">Filter by Strand</label>
          <select id="strand-select" v-model="selectedStrand" class="form-control">
            <option v-for="(strand, key) in shsStrands" :key="key" :value="key">{{ strand.name }}</option>
          </select>
        </div>
        <!-- Category Filter -->
        <div class="form-group">
          <label for="category-select">Filter by Subject Category</label>
          <select id="category-select" v-model="selectedCategory" class="form-control">
            <option value="all">All Categories</option>
            <option v-for="category in categories" :key="category" :value="category">{{ category.charAt(0).toUpperCase() + category.slice(1) }}</option>
          </select>
        </div>
      </div>

      <div class="subjects-grid">
        <div v-for="subject in filteredSubjects" :key="subject.code" class="subject-card" @click="selectSubject(subject.code)">
           <div class="icon-wrapper" :style="{ background: subject.gradient }">
            <div class="icon" v-html="subject.svg"></div>
          </div>
          <h3 class="subject-name">{{ subject.name }}</h3>
        </div>
      </div>

       <p v-if="filteredSubjects.length === 0" class="no-subjects-message">
        No subjects found for the selected filters.
      </p>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { shsSubjects as shsStrands } from '../data/shsSubjects.js';

const router = useRouter();

const selectedStrand = ref(Object.keys(shsStrands)[0]);
const selectedCategory = ref('all');

const categories = computed(() => {
  if (!shsStrands[selectedStrand.value]) return [];
  return Object.keys(shsStrands[selectedStrand.value].subjects);
});

const categoryStyles = {
  core: { 
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 10H9V8h10v2z"/></svg>', 
    gradient: 'linear-gradient(to right, #1E88E5, #0D47A1)' 
  },
  applied: { 
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6.1 6.1 9 1.6 4.5C.5 6.9 1 9.9 3 11.9c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.4-.4.4-1.1 0-1.5z"/></svg>', 
    gradient: 'linear-gradient(to right, #43A047, #1B5E20)' 
  },
  specialized: { 
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>', 
    gradient: 'linear-gradient(to right, #5E35B1, #311B92)' 
  },
};

const filteredSubjects = computed(() => {
  const strandData = shsStrands[selectedStrand.value];
  if (!strandData) return [];

  let allSubjects = [];
  for (const category in strandData.subjects) {
    const style = categoryStyles[category] || { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-0.75L9 9V4zm6 14H9v-2h6v2zm3-4H6v-2h12v2z"/></svg>', gradient: 'linear-gradient(to right, #757575, #424242)' };
    strandData.subjects[category].forEach(subject => {
      allSubjects.push({ ...subject, category, ...style });
    });
  }

  if (selectedCategory.value === 'all') {
    return allSubjects;
  }
  
  return allSubjects.filter(subject => subject.category === selectedCategory.value);
});

const goBack = () => router.push('/teacher');
const selectSubject = (subjectCode) => router.push(`/teacher/shs/class-management/${subjectCode}`);

</script>

<style scoped>
.subjects-container { min-height: 100vh; background-color: var(--background-color); }
.subjects-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; }
.back-btn { background-color: var(--secondary-color); }

.subjects-main { padding: var(--spacing-xl); max-width: 1400px; margin: 0 auto;}

.filter-controls {
  display: flex;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
  background-color: var(--white-color);
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.form-group { flex: 1; }
.form-group label { display: block; font-weight: 500; margin-bottom: var(--spacing-sm); }
.form-control { width: 100%; box-sizing: border-box; padding: var(--spacing-md); border-radius: var(--border-radius-md); border: 1px solid #ccc; font-size: 1rem; }

.subjects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--spacing-xl); }

.subject-card {
  background-color: var(--white-color);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05);
}

.subject-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.icon-wrapper {
  padding: var(--spacing-xl) 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

.icon {
  width: 64px;
  height: 64px;
  color: white;
}

.subject-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--font-color);
  padding: var(--spacing-lg) var(--spacing-md);
  background-color: var(--white-color);
  min-height: 50px;
}

.no-subjects-message {
  text-align: center;
  font-size: 1.2rem;
  color: #6B7280;
  margin-top: var(--spacing-xxl);
}
</style>
