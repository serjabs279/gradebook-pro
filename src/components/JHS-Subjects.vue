<template>
  <div class="subjects-container">
    <header class="subjects-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ JHS Subjects</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back</button>
      </nav>
    </header>

    <main class="subjects-main">
      <h2 class="page-heading">Select a Subject to Manage</h2>
      <div class="subjects-grid">
        <div v-for="subject in subjects" :key="subject.code" class="subject-card" @click="selectSubject(subject.code)">
          <div class="icon-wrapper" :style="{ background: subject.gradient }">
            <div class="icon" v-html="subject.svg"></div>
          </div>
          <h3 class="subject-name">{{ subject.name }}</h3>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const subjects = ref([
  { name: 'Filipino', code: 'JHS-FIL', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-0.75L9 9V4zm6 14H9v-2h6v2zm3-4H6v-2h12v2z"/></svg>', gradient: 'linear-gradient(to right, #e53935, #b71c1c)' },
  { name: 'English', code: 'JHS-ENG', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 10H9V8h10v2z"/></svg>', gradient: 'linear-gradient(to right, #1E88E5, #0D47A1)' },
  { name: 'Mathematics', code: 'JHS-MAT', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-4-4H7v-2h6v2zm4-4h-2V7h2v2z"/></svg>', gradient: 'linear-gradient(to right, #43A047, #1B5E20)' },
  { name: 'Science', code: 'JHS-SCI', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z"/></svg>', gradient: 'linear-gradient(to right, #5E35B1, #311B92)' },
  { name: 'Araling Panlipunan', code: 'JHS-AP', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1h-2v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>', gradient: 'linear-gradient(to right, #00897B, #004D40)' },
  { name: 'Edukasyon sa Pagpapakatao', code: 'JHS-ESP', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>', gradient: 'linear-gradient(to right, #F9A825, #F57F17)' },
  { name: 'Technology & Livelihood', code: 'JHS-TLE', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6.1 6.1 9 1.6 4.5C.5 6.9 1 9.9 3 11.9c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.4-.4.4-1.1 0-1.5z"/></svg>', gradient: 'linear-gradient(to right, #FB8C00, #E65100)' },
  { name: 'Music', code: 'JHS-MUS', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>', gradient: 'linear-gradient(to right, #D81B60, #880E4F)' },
  { name: 'Arts', code: 'JHS-ART', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17.71 3.29C17.32 2.9 16.69 2.9 16.3 3.29L14 5.59V4c0-.55-.45-1-1-1s-1 .45-1 1v1.59L9.71 3.29C9.32 2.9 8.69 2.9 8.3 3.29L3.29 8.3c-.39.39-.39 1.02 0 1.41L11.59 18H7c-.55 0-1 .45-1 1s.45 1 1 1h10c.55 0 1-.45 1-1s-.45-1-1-1h-4.59l8.29-8.29c.39-.39.39-1.02 0-1.41l-4.99-4.99zM12 13.59L6.41 8 8 6.41 13.59 12 12 13.59z"/></svg>', gradient: 'linear-gradient(to right, #8E24AA, #4A148C)' },
  { name: 'Physical Education', code: 'JHS-PE', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 6H3c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V7c0-.55-.45-1-1-1zM11 16H9v-2H7v2H5v-4c0-.55.45-1 1-1h4v5zm8-4h-4c-.55 0-1 .45-1 1v4h-2v-5h5c.55 0 1 .45 1 1v4h-2v-3z"/></svg>', gradient: 'linear-gradient(to right, #039BE5, #01579B)' },
  { name: 'Health', code: 'JHS-HEA', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95zM12 13c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm-1 7.95c-3.39-.49-6-3.39-6-6.92 0-.9.18-1.75.48-2.54L2.88 9.93C2.32 11.17 2 12.55 2 14c0 5.18 3.95 9.45 9 9.95v-3.03z"/></svg>', gradient: 'linear-gradient(to right, #388E3C, #1B5E20)' },
]);

const goBack = () => {
  router.push('/teacher');
};

const selectSubject = (subjectCode) => {
  router.push(`/teacher/jhs/class-management/${subjectCode}`);
};
</script>

<style scoped>
.subjects-container { min-height: 100vh; background-color: var(--background-color); }
.subjects-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; }
.back-btn { background-color: var(--secondary-color); }

.subjects-main { padding: var(--spacing-xl); max-width: 1200px; margin: 0 auto;}
.page-heading { font-size: 2rem; font-weight: 700; color: var(--font-color); margin-bottom: var(--spacing-xl); text-align: center; }

.subjects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: var(--spacing-xl); }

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
}
</style>
