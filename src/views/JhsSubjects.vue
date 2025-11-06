<template>
  <div class="subjects-container">
    <header class="subjects-header">
      <h1>Junior High School Subjects</h1>
      <router-link to="/teacher">Back to Dashboard</router-link>
    </header>
    <main class="subjects-main">
      <div class="subject-list">
        <div class="subject-card" v-for="subject in jhsSubjects" :key="subject.code">
          <h4>{{ subject.name }}</h4>
          <p>Code: {{ subject.code }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
const jhsSubjects = [
  { name: 'Filipino', code: 'JHS-FIL' },
  { name: 'English', code: 'JHS-ENG' },
  { name: 'Mathematics', code: 'JHS-MATH' },
  { name: 'Science', code: 'JHS-SCI' },
  { name: 'Araling Panlipunan (AP)', code: 'JHS-AP' },
  { name: 'Edukasyon sa Pagpapakatao (EsP)', code: 'JHS-ESP' },
  { name: 'Technology and Livelihood Education (TLE)', code: 'JHS-TLE' },
  { name: 'Music, Arts, Physical Education, and Health (MAPEH)', code: 'JHS-MAPEH' },
];
</script>

<style scoped>
.subjects-container {
  padding: 2rem;
  background-color: #f0f2f5;
  min-height: 100vh;
}

.subjects-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.subjects-header h1 {
  font-size: 2rem;
  color: #333;
}

.subjects-header a {
  text-decoration: none;
  color: #007bff;
  font-weight: bold;
}

.subject-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.subject-card {
  background-color: #fff;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
}

.subject-card:hover {
    transform: translateY(-5px);
}

.subject-card h4 {
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: #0056b3;
}

.subject-card p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}
</style>
