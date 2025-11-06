<template>
  <div class="management-container">
    <header class="management-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ {{ isTeacherRoute ? 'JHS Subjects' : 'JHS Management' }}</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back</button>
      </nav>
    </header>

    <main class="management-main">
      <!-- ADMIN VIEW -->
      <template v-if="!isTeacherRoute">
        <h2 class="page-heading">Junior High School Levels</h2>
        <div class="actions-grid">
          <div v-for="grade in jhsGradeLevels" :key="grade.level" class="action-card" @click="navigateToSectionView(grade.level)">
            <div class="icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="40px" height="40px"><path d="M12 12.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM10.5 14h3a5.5 5.5 0 0 1-5.5 5.5v-1.5c0-1.42 2.29-2.5 5.5-2.5z"/><path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-8 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM9 14h6a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1z"/></svg>
            </div>
            <h2 class="action-title">Grade {{ grade.level }}</h2>
            <p class="action-description">{{ grade.sections }} Sections</p>
          </div>
        </div>
      </template>

      <!-- TEACHER VIEW -->
      <template v-else>
         <div class="teacher-view-grid">
            <div class="card assigned-classes-card">
              <h2>Assigned Classes for {{ subjectName }}</h2>
              <p v-if="assignedClasses.length === 0">No classes have been added to this subject yet.</p>
              <ul v-else class="assigned-list">
                <li v-for="cls in assignedClasses" :key="`${cls.gradeLevel}-${cls.section}`" class="assigned-item">
                  <span>Grade {{ cls.gradeLevel }} - {{ cls.section }}</span>
                  <button @click="navigateToTeacherRoster(cls.gradeLevel, cls.section)" class="button view-btn">View Roster</button>
                </li>
              </ul>
            </div>

            <div class="card selection-card">
              <h2>Add New Class</h2>
              <div class="form-group">
                <label for="grade-level">Grade Level</label>
                <select id="grade-level" v-model="selectedGradeLevel" class="form-control">
                  <option disabled value="">Please select a grade level</option>
                  <option v-for="grade in availableGrades" :key="grade" :value="grade">Grade {{ grade }}</option>
                </select>
              </div>

              <div class="form-group">
                <label for="section">Section</label>
                <select id="section" v-model="selectedSection" :disabled="!selectedGradeLevel" class="form-control">
                  <option disabled value="">Please select a section</option>
                  <option v-for="sec in availableSections" :key="sec" :value="sec">{{ sec }}</option>
                </select>
              </div>

              <button @click="addNewClass" :disabled="!selectedGradeLevel || !selectedSection" class="button add-btn">Add Class</button>
            </div>
         </div>
      </template>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getAssignedClasses, assignClassToSubject } from '../data/teacherAssignments.js';
import { getAvailableGradesAndSections } from '../data/students.js';

const route = useRoute();
const router = useRouter();

// --- Role & Route Detection ---
const isTeacherRoute = computed(() => route.path.startsWith('/teacher'));
const subjectCode = computed(() => (isTeacherRoute.value ? route.params.subjectCode : null));

// --- Data Initialization ---
const allGradesAndSections = getAvailableGradesAndSections();
const assignedClasses = ref(subjectCode.value ? getAssignedClasses(subjectCode.value) : []);

// Form state for teachers
const selectedGradeLevel = ref('');
const selectedSection = ref('');

// --- Computed Properties ---
const subjectName = computed(() => (subjectCode.value ? subjectCode.value.replace('JHS-', '') : ''));

// For Admin View: Computes grade levels and section counts
const jhsGradeLevels = computed(() => {
  return ['7', '8', '9', '10'].map(level => {
    const sections = allGradesAndSections[level] ? Object.keys(allGradesAndSections[level]).length : 0;
    return { level, sections };
  });
});

// For Teacher View: Available grades and sections for the dropdowns
const availableGrades = computed(() => Object.keys(allGradesAndSections));
const availableSections = computed(() => {
  return selectedGradeLevel.value ? Object.keys(allGradesAndSections[selectedGradeLevel.value] || {}) : [];
});

// --- Methods ---
const addNewClass = () => {
  if (selectedGradeLevel.value && selectedSection.value && subjectCode.value) {
    assignClassToSubject(subjectCode.value, selectedGradeLevel.value, selectedSection.value);
    assignedClasses.value = getAssignedClasses(subjectCode.value);
    selectedGradeLevel.value = '';
    selectedSection.value = '';
  }
};

const goBack = () => {
  if (isTeacherRoute.value) {
    router.push('/teacher/jhs');
  } else {
    router.push('/admin');
  }
};

const navigateToSectionView = (gradeLevel) => {
    router.push(`/admin/jhs/${gradeLevel}`);
};

const navigateToTeacherRoster = (gradeLevel, section) => {
  if (subjectCode.value) {
    router.push(`/teacher/jhs/roster/${subjectCode.value}/${gradeLevel}/${section}`);
  }
};
</script>

<style scoped>
/* --- Base & Header --- */
.management-container { min-height: 100vh; background-color: var(--background-color); }
.management-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; }
.back-btn { background-color: var(--secondary-color); }
.management-main { padding: var(--spacing-xl); }
.page-heading { font-size: 1.75rem; font-weight: 600; color: var(--font-color); margin-bottom: var(--spacing-xl); text-align: center; }

/* --- Admin Grid --- */
.actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--spacing-xl); max-width: 1200px; margin: 0 auto; }
.action-card { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); text-align: center; cursor: pointer; transition: transform 0.3s ease, box-shadow 0.3s ease; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05); }
.action-card:hover { transform: translateY(-8px); box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.08); }
.icon-wrapper { margin: 0 auto var(--spacing-md); width: 70px; height: 70px; border-radius: 50%; display: flex; justify-content: center; align-items: center; background: linear-gradient(135deg, var(--primary-color), var(--primary-color-dark)); color: var(--white-color); }
.action-title { font-size: 1.5rem; font-weight: 600; margin-bottom: var(--spacing-sm); color: var(--font-color); }
.action-description { font-size: 1rem; color: #6B7280; }

/* --- Teacher Grid & Cards --- */
.teacher-view-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: var(--spacing-xl); align-items: start; max-width: 1200px; margin: 0 auto; }
.card { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05); }
.card h2 { font-size: 1.5rem; font-weight: 600; color: var(--primary-color); margin-top: 0; margin-bottom: var(--spacing-lg); border-bottom: 1px solid #eee; padding-bottom: var(--spacing-md); }
.assigned-list { list-style: none; padding: 0; margin: 0; }
.assigned-item { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) 0; border-bottom: 1px solid #eee; }
.assigned-item:last-child { border-bottom: none; }
.assigned-item span { font-weight: 500; font-size: 1.1rem; }
.view-btn { padding: var(--spacing-sm) var(--spacing-md); font-size: 0.9rem; background-color: var(--primary-color); }
.form-group { margin-bottom: var(--spacing-lg); }
.form-group label { display: block; font-weight: 500; margin-bottom: var(--spacing-sm); }
.form-control { box-sizing: border-box; width: 100%; padding: var(--spacing-md); border-radius: var(--border-radius-md); border: 1px solid #ccc; font-size: 1rem; }
.add-btn { width: 100%; font-size: 1.1rem; }
</style>
