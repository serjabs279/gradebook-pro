<template>
  <div class="management-container">
    <header class="management-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ {{ isTeacherRoute ? 'SHS Subjects' : 'SHS Management' }}</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back</button>
      </nav>
    </header>

    <main class="management-main">
      <!-- ADMIN VIEW -->
      <template v-if="!isTeacherRoute">
        <h2 class="page-heading">Senior High School Levels</h2>
        <div class="actions-grid">
          <div v-for="grade in shsGradeLevels" :key="grade.level" class="action-card" @click="navigateToShsGrade(grade.level)">
            <div class="icon-wrapper shs-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="40px" height="40px">
                <path d="M22 9L12 4 2 9v9h20V9zM12 6.33L19.36 10H4.64L12 6.33zM4 11h7v5H4v-5zm9 5h7v-5h-7v5z"/>
              </svg>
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
              <div class="form-group semester-selector">
                <label for="semester">Semester</label>
                <select id="semester" v-model="selectedSemester" class="form-control">
                  <option value="1st Semester">1st Semester</option>
                  <option value="2nd Semester">2nd Semester</option>
                </select>
              </div>
              <p v-if="assignedClasses.length === 0">No classes added for this semester.</p>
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
              <button @click="addNewClass" :disabled="!selectedGradeLevel || !selectedSection" class="button add-btn">Add Class to {{ selectedSemester }}</button>
              <p v-if="showSuccessMessage" class="success-message">Class added successfully!</p>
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

const isTeacherRoute = computed(() => route.path.startsWith('/teacher'));
const subjectCode = computed(() => (isTeacherRoute.value ? route.params.subjectCode : null));

const allGradesAndSections = getAvailableGradesAndSections();
const selectedSemester = ref('1st Semester');
const forceRerender = ref(0);

const assignedClasses = computed(() => {
    forceRerender.value;
    if (!subjectCode.value) return [];
    return getAssignedClasses(subjectCode.value, selectedSemester.value);
});

const selectedGradeLevel = ref('');
const selectedSection = ref('');
const showSuccessMessage = ref(false);

const subjectName = computed(() => (subjectCode.value ? subjectCode.value.replace('SHS-', '') : ''));

const shsGradeLevels = computed(() => {
  return ['11', '12'].map(level => {
    const sections = allGradesAndSections[level] ? Object.keys(allGradesAndSections[level]).length : 0;
    return { level, sections };
  });
});

const availableGrades = computed(() => ['11', '12']);
const availableSections = computed(() => {
  return selectedGradeLevel.value ? Object.keys(allGradesAndSections[selectedGradeLevel.value] || {}) : [];
});

const addNewClass = () => {
  if (selectedGradeLevel.value && selectedSection.value && subjectCode.value) {
    assignClassToSubject(subjectCode.value, selectedGradeLevel.value, selectedSection.value, selectedSemester.value);
    forceRerender.value++; 
    selectedGradeLevel.value = '';
    selectedSection.value = '';
    showSuccessMessage.value = true;
    setTimeout(() => { showSuccessMessage.value = false; }, 3000);
  }
};

const goBack = () => {
  if (isTeacherRoute.value) {
    router.push('/teacher/shs');
  } else {
    router.push('/admin');
  }
};

const navigateToShsGrade = (gradeLevel) => {
  router.push(`/admin/shs/${gradeLevel}`);
};

const navigateToTeacherRoster = (gradeLevel, section) => {
  if (subjectCode.value) {
    router.push({ 
      name: 'ShsClassRoster', 
      params: { subjectCode: subjectCode.value, gradeLevel, section },
      query: { semester: selectedSemester.value }
    });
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
.actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: var(--spacing-xl); max-width: 800px; margin: 0 auto; }
.action-card { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); text-align: center; cursor: pointer; transition: transform 0.3s ease, box-shadow 0.3s ease; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05); }
.action-card:hover { transform: translateY(-8px); box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.08); }
.icon-wrapper { margin: 0 auto var(--spacing-md); width: 70px; height: 70px; border-radius: 50%; display: flex; justify-content: center; align-items: center; color: var(--white-color); }
.jhs-icon { background: linear-gradient(135deg, var(--primary-color), var(--primary-color-dark)); }
.shs-icon { background: linear-gradient(135deg, var(--secondary-color), #059669); }
.action-title { font-size: 1.5rem; font-weight: 600; margin-bottom: var(--spacing-sm); color: var(--font-color); }
.action-description { font-size: 1rem; color: #6B7280; }

/* --- Teacher Grid & Cards --- */
.teacher-view-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: var(--spacing-xl); align-items: start; max-width: 1200px; margin: 0 auto; }
.card { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05); }
.card h2 { font-size: 1.5rem; font-weight: 600; color: var(--primary-color); margin-top: 0; margin-bottom: var(--spacing-lg); border-bottom: 1px solid #eee; padding-bottom: var(--spacing-md); }
.semester-selector { margin-bottom: var(--spacing-lg); padding-bottom: var(--spacing-lg); }
.semester-selector .form-control { font-size: 1.1rem; font-weight: 500; padding: var(--spacing-md); }
.assigned-list { list-style: none; padding: 0; margin: 0; }
.assigned-item { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) 0; border-bottom: 1px solid #eee; }
.assigned-item:last-child { border-bottom: none; }
.assigned-item span { font-weight: 500; font-size: 1.1rem; }
.view-btn { padding: var(--spacing-sm) var(--spacing-md); font-size: 0.9rem; background-color: var(--primary-color); }
.form-group { margin-bottom: var(--spacing-lg); }
.form-group label { display: block; font-weight: 500; margin-bottom: var(--spacing-sm); }
.form-control { box-sizing: border-box; width: 100%; padding: var(--spacing-md); border-radius: var(--border-radius-md); border: 1px solid #ccc; font-size: 1rem; }
.add-btn { width: 100%; font-size: 1.1rem; }
.success-message { text-align: center; color: var(--primary-color); font-weight: 600; margin-top: var(--spacing-lg); }

</style>