<template>
  <div class="roster-container">
    <header class="roster-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ Admin Roster / Grade {{ gradeLevel }}</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back</button>
      </nav>
    </header>

    <main class="roster-main">
      <div class="card roster-card">
        <div class="roster-card-header">
            <h2 class="roster-title">Manage Student Roster</h2>
            <div class="header-actions">
                <button @click="isUploadModalOpen = true" class="button upload-csv-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20px" height="20px"><path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/></svg>
                    Upload CSV
                </button>
                <button @click="isAddStudentModalOpen = true" class="button add-student-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20px" height="20px"><path d="M12 4a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2h-6v6a1 1 0 1 1-2 0v-6H5a1 1 0 1 1 0-2h6V5a1 1 0 0 1 1-1z"/></svg>
                    Add Student
                </button>
            </div>
        </div>

        <div v-if="sections.length > 0" class="tabs">
          <nav class="tab-nav">
            <button 
              v-for="section in sections" 
              :key="section"
              :class="['tab-item', { 'active': activeTab === section }]" 
              @click="activeTab = section"
            >
              Section {{ section }}
            </button>
          </nav>

          <div class="tab-content">
            <h3 class="current-roster-title">Roster for Section {{ activeTab }}</h3>
            <div class="student-list-wrapper">
              <table v-if="students.length > 0" class="student-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="student in students" :key="student.id">
                    <td>{{ student.name }}</td>
                    <td class="actions-cell">
                        <button class="button-icon edit-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20px" height="20px"><path d="M20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83zM3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></svg></button>
                        <button @click="deleteStudentHandler(student.id)" class="button-icon delete-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20px" height="20px"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg></button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p v-else class="no-students">No students have been enrolled in this section yet.</p>
            </div>
          </div>

        </div>
        <p v-else class="no-students">No sections have been created for this grade level.</p>
      </div>
    </main>

    <AddStudentModal 
      :isOpen="isAddStudentModalOpen" 
      @close="isAddStudentModalOpen = false" 
      @add-student="handleAddStudent" 
    />

    <UploadStudentsModal 
      v-if="isUploadModalOpen" 
      @close="isUploadModalOpen = false" 
      @upload="handleStudentUpload"
    />

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getAvailableGradesAndSections, getStudentsForClass, addStudentToSection, deleteStudent } from '../data/students.js';
import AddStudentModal from '../components/AddStudentModal.vue';
import UploadStudentsModal from '../components/UploadStudentsModal.vue';

const router = useRouter();
const props = defineProps({
  gradeLevel: { type: [String, Number], required: true },
});

const isAddStudentModalOpen = ref(false);
const isUploadModalOpen = ref(false);
const allGradesAndSections = getAvailableGradesAndSections();

const sections = computed(() => {
  return Object.keys(allGradesAndSections[props.gradeLevel] || {});
});

const activeTab = ref(sections.value.length > 0 ? sections.value[0] : '');

const students = computed(() => {
  if (!activeTab.value) return [];
  return getStudentsForClass(props.gradeLevel, activeTab.value);
});

const handleAddStudent = (newStudent) => {
  addStudentToSection(props.gradeLevel, activeTab.value, newStudent.name);
  isAddStudentModalOpen.value = false;
};

const handleStudentUpload = (studentNames) => {
  if (!activeTab.value) return;
  studentNames.forEach(name => {
    addStudentToSection(props.gradeLevel, activeTab.value, name);
  });
  isUploadModalOpen.value = false;
};

const deleteStudentHandler = (studentId) => {
  if (confirm('Are you sure you want to delete this student?')) {
    deleteStudent(studentId, props.gradeLevel, activeTab.value);
  }
};

const goBack = () => {
  const destination = props.gradeLevel > 10 ? '/admin/shs' : '/admin/jhs';
  router.push(destination);
};
</script>

<style scoped>
/* Existing styles remain the same */
.roster-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg); border-bottom: 1px solid #e5e7eb; padding-bottom: var(--spacing-lg); }
.header-actions { display: flex; gap: var(--spacing-md); }
.upload-csv-btn { background-color: var(--accent-color); display: inline-flex; align-items: center; gap: var(--spacing-sm); }

.roster-container { min-height: 100vh; background-color: var(--background-color); }
.roster-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; }
.back-btn { background-color: var(--secondary-color); }

.roster-main { padding: var(--spacing-xl); }
.roster-card { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05); max-width: 900px; margin: 0 auto; }

.roster-title { font-size: 1.5rem; font-weight: 600; color: var(--font-color); margin: 0; }
.add-student-btn { background-color: var(--primary-color); display: inline-flex; align-items: center; gap: var(--spacing-sm); }

.tabs { width: 100%; }
.tab-nav { display: flex; border-bottom: 2px solid #e5e7eb; margin-bottom: var(--spacing-lg); }
.tab-item { padding: var(--spacing-md) var(--spacing-lg); border: none; background: none; cursor: pointer; font-size: 1.1rem; font-weight: 500; color: #6B7280; margin-bottom: -2px; border-bottom: 2px solid transparent; transition: color 0.2s ease, border-color 0.2s ease; }
.tab-item.active { color: var(--primary-color); border-bottom-color: var(--primary-color); font-weight: 600; }
.tab-item:hover { color: var(--primary-color); }

.current-roster-title { font-size: 1.25rem; font-weight: 600; color: var(--font-color); margin-bottom: var(--spacing-lg); }
.student-list-wrapper { max-height: 60vh; overflow-y: auto; border: 1px solid #e5e7eb; border-radius: var(--border-radius-md); }
.student-table { width: 100%; border-collapse: collapse; }
.student-table th, .student-table td { padding: var(--spacing-md); text-align: left; border-bottom: 1px solid #e5e7eb; }
.student-table th { background-color: #f9fafb; font-weight: 600; color: #374151; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.05em; }
.student-table tbody tr:last-child td { border-bottom: none; }
.student-table tbody tr:hover { background-color: #f3f4f6; }

.actions-cell { text-align: right; }
.button-icon { background: none; border: none; cursor: pointer; padding: var(--spacing-xs); border-radius: 50%; transition: background-color 0.2s ease; }
.button-icon:hover { background-color: #e5e7eb; }
.edit-btn { color: var(--primary-color); }
.delete-btn { color: var(--danger-color); }

.no-students { color: #777; text-align: center; padding: var(--spacing-xl); font-size: 1.1rem; }
</style>
