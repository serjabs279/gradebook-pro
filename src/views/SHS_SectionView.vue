<template>
  <div class="section-view-container">
    <header class="section-view-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ Admin / SHS / Grade {{ gradeLevel }}</span>
      </div>
      <nav>
        <button @click="goBack" class="button back-btn">Back to SHS Levels</button>
      </nav>
    </header>

    <main class="section-view-main">
      <div class="page-actions">
        <h2 class="page-heading">{{ groupingTerm }}s for Grade {{ gradeLevel }}</h2>
        <button @click="openAddModal" class="button add-btn">Add New {{ groupingTerm }}</button>
      </div>

      <div class="sections-grid">
        <div v-for="section in sections" :key="section.name" class="section-card">
          <div class="card-content" @click="navigateToRoster(section.name)">
            <div class="icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="40px" height="40px"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
            </div>
            <h3 class="section-name">{{ section.name }}</h3>
            <p class="student-count">{{ section.students }} Students</p>
          </div>
          <div class="card-actions">
            <button @click.stop="openEditModal(section.name)" class="action-btn edit-btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="20px" height="20px"><path d="M17.414 2.586a2 2 0 0 0-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 0 0 0-2.828zM5 14a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H5z"/></svg>
            </button>
            <button @click.stop="openDeleteModal(section.name)" class="action-btn delete-btn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="20px" height="20px"><path fill-rule="evenodd" d="M9 2a1 1 0 0 0-1 1v1H4a1 1 0 0 0 0 2h1v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6h1a1 1 0 1 0 0-2h-4V3a1 1 0 0 0-1-1H9zm2 4v9H9V6h2zm-4 0v9H5V6h2z" clip-rule="evenodd"/></svg>
            </button>
          </div>
        </div>
        <div v-if="sections.length === 0" class="no-sections-card">
          <p>No {{ groupingTerm.toLowerCase() }}s found. Click the button above to add one.</p>
        </div>
      </div>
    </main>

    <!-- Modals -->
    <AddSectionModal
      :isVisible="isAddModalVisible"
      :groupingTerm="groupingTerm"
      @close="isAddModalVisible = false"
      @create="handleCreate"
    />
    <EditSectionModal
      :isVisible="isEditModalVisible"
      :groupingTerm="groupingTerm"
      :currentName="selectedSection"
      @close="isEditModalVisible = false"
      @update="handleUpdate"
    />
    <ConfirmationModal
      :isVisible="isDeleteModalVisible"
      title="Confirm Deletion"
      :message="`Are you sure you want to delete this ${groupingTerm.toLowerCase()}? This action cannot be undone.`"
      @close="isDeleteModalVisible = false"
      @confirm="handleDelete"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getAvailableGradesAndSections, addSection, updateSection, deleteSection } from '../data/students.js';
import AddSectionModal from '../components/AddSectionModal.vue';
import EditSectionModal from '../components/EditSectionModal.vue';
import ConfirmationModal from '../components/ConfirmationModal.vue';

const route = useRoute();
const router = useRouter();

const gradeLevel = computed(() => route.params.gradeLevel);
const allGradesAndSections = ref(getAvailableGradesAndSections());

const sections = computed(() => {
  const gradeData = allGradesAndSections.value[gradeLevel.value] || {};
  return Object.keys(gradeData).map(sectionName => ({
    name: sectionName,
    students: gradeData[sectionName]?.length || 0,
  }));
});

const groupingTerm = computed(() => (parseInt(gradeLevel.value) >= 11 ? 'Strand' : 'Section'));

// Modal visibility state
const isAddModalVisible = ref(false);
const isEditModalVisible = ref(false);
const isDeleteModalVisible = ref(false);
const selectedSection = ref(null);

// --- Modal Opening Methods ---
const openAddModal = () => {
  isAddModalVisible.value = true;
};

const openEditModal = (name) => {
  selectedSection.value = name;
  isEditModalVisible.value = true;
};

const openDeleteModal = (name) => {
  selectedSection.value = name;
  isDeleteModalVisible.value = true;
};

// --- CRUD Handlers ---
const refreshData = () => {
  allGradesAndSections.value = getAvailableGradesAndSections();
};

const handleCreate = (newName) => {
  addSection(gradeLevel.value, newName);
  refreshData();
  isAddModalVisible.value = false;
};

const handleUpdate = (newName) => {
  if (selectedSection.value) {
    updateSection(gradeLevel.value, selectedSection.value, newName);
    refreshData();
  }
  isEditModalVisible.value = false;
};

const handleDelete = () => {
  if (selectedSection.value) {
    deleteSection(gradeLevel.value, selectedSection.value);
    refreshData();
  }
  isDeleteModalVisible.value = false;
};

// --- Navigation ---
const goBack = () => {
  router.push('/admin/shs');
};

const navigateToRoster = (section) => {
  router.push(`/admin/roster/${gradeLevel.value}/${section}`);
};
</script>


<style scoped>
.section-view-container { min-height: 100vh; background-color: var(--background-color); }
.section-view-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; }
.back-btn { background-color: var(--secondary-color); }
.section-view-main { padding: var(--spacing-xl); max-width: 1200px; margin: 0 auto; }
.page-actions { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-xl); }
.page-heading { font-size: 1.75rem; font-weight: 600; color: var(--font-color); }
.add-btn { background-color: var(--primary-color); }

.sections-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--spacing-xl); }

.section-card {
  background-color: var(--white-color);
  border-radius: var(--border-radius-lg);
  overflow: hidden; /* Contains the action buttons within the card's rounded corners */
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.3s ease;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05);
}
.section-card:hover { box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.08); }

.card-content {
    padding: var(--spacing-xl);
    text-align: center;
    cursor: pointer;
    flex-grow: 1;
    transition: transform 0.3s ease;
}
.card-content:hover { transform: translateY(-4px); }

.icon-wrapper {
  margin: 0 auto var(--spacing-md);
  width: 60px; height: 60px;
  border-radius: 50%;
  display: flex; justify-content: center; align-items: center;
  background: linear-gradient(135deg, var(--secondary-color), #059669);
  color: var(--white-color);
}

.section-name { font-size: 1.4rem; font-weight: 600; color: var(--font-color); margin-bottom: var(--spacing-sm); }
.student-count { font-size: 1rem; color: #6B7280; }

.card-actions {
    display: flex;
    background-color: #f9fafb; /* A slightly off-white background */
    border-top: 1px solid #e5e7eb;
}

.action-btn {
    flex-grow: 1;
    padding: var(--spacing-md);
    background-color: transparent;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s ease;
    color: #6B7280;
}
.action-btn:hover { background-color: #f3f4f6; }
.action-btn.edit-btn:hover { color: var(--primary-color); }
.action-btn.delete-btn:hover { color: #ef4444; /* A standard red for delete */ }
.action-btn:not(:last-child) { border-right: 1px solid #e5e7eb; }

.no-sections-card {
    background-color: var(--white-color);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-xl);
    text-align: center;
    grid-column: 1 / -1; 
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05);
}
.no-sections-card p { font-size: 1.2rem; color: var(--font-color); font-weight: 500;}
</style>