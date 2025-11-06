<!-- The template section defines the HTML structure of the component. -->
<template>
  <!-- The main container for the admin class management view. -->
  <div class="class-management-container">
    <!-- The header section, containing the title and a back button. -->
    <header class="class-management-header">
      <!-- The main title. -->
      <h1>Student Roster Management</h1>
      <!-- The back button. Calls the 'goBackToAdminDashboard' function when clicked. -->
      <button @click="goBackToAdminDashboard" class="button back-btn">Back to Dashboard</button>
    </header>

    <!-- The main content area where the admin selects grade level and grouping. -->
    <main class="class-management-main">
      <!-- A card that contains the selection form. -->
      <div class="card selection-card">
        <h2 class="card-title">Select a Class to Manage</h2>
        
        <!-- Form group for selecting the grade level. -->
        <div class="form-group">
          <label for="grade-level">Grade Level</label>
          <select id="grade-level" v-model="selectedGradeLevel" class="form-control">
            <option disabled value="">Please select a grade level</option>
            <option v-for="grade in gradeLevels" :key="grade" :value="grade">Grade {{ grade }}</option>
          </select>
        </div>

        <!-- Form group for selecting an existing grouping (Section or Strand). -->
        <div class="form-group">
          <label :for="groupingTerm.toLowerCase()">{{ groupingTerm }}</label>
          <select :id="groupingTerm.toLowerCase()" v-model="selectedSection" :disabled="!selectedGradeLevel" class="form-control">
            <option disabled value="">Please select a {{ groupingTerm.toLowerCase() }}</option>
            <option v-for="section in sections" :key="section" :value="section">{{ section }}</option>
          </select>
        </div>

        <!-- Form group for creating a new grouping (Section or Strand). -->
        <div class="form-group">
          <label :for="`new-${groupingTerm.toLowerCase()}`">Or Create New {{ groupingTerm }}</label>
          <div class="input-group">
            <input 
              type="text" 
              :id="`new-${groupingTerm.toLowerCase()}`" 
              v-model.trim="newSectionName" 
              :placeholder="placeholderText" 
              :disabled="!selectedGradeLevel" 
              class="form-control" 
            />
            <button @click="createGrouping" :disabled="!newSectionName" class="button">Create</button>
          </div>
        </div>

        <!-- Action button to proceed to the admin roster view. -->
        <button @click="proceedToRoster" :disabled="!selectedGradeLevel || !selectedSection" class="button proceed-btn">Manage Roster</button>
      </div>
    </main>
  </div>
</template>

<!-- The script setup section defines the component's logic using the Composition API. -->
<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

// --- Routing ---
const router = useRouter();

// --- State Management ---
const selectedGradeLevel = ref(''); 
const selectedSection = ref('');    
const newSectionName = ref('');      

const gradeLevels = ref([7, 8, 9, 10, 11, 12]);

// In a real app, this list would be dynamically fetched based on the selected grade level.
const sections = ref(['Section A', 'Section B']); // Represents both sections and strands

// --- Computed Properties ---
const groupingTerm = computed(() => {
  const grade = parseInt(selectedGradeLevel.value, 10);
  return grade >= 11 ? 'Strand' : 'Section';
});

const placeholderText = computed(() => {
  return groupingTerm.value === 'Strand' 
    ? 'e.g., STEM, ABM' 
    : 'e.g., Generosity';
});

// --- Methods ---
const createGrouping = () => {
  if (newSectionName.value && !sections.value.includes(newSectionName.value)) {
    sections.value.push(newSectionName.value);
    selectedSection.value = newSectionName.value;
    newSectionName.value = '';
  }
};

const goBackToAdminDashboard = () => {
  router.push('/admin');
};

const proceedToRoster = () => {
  router.push(`/admin/roster/${selectedGradeLevel.value}/${selectedSection.value}`);
};

</script>

<!-- The style section defines the component's CSS. 'scoped' means these styles only apply to this component. -->
<style scoped>
.class-management-container {
  min-height: 100vh;
  background-color: var(--background-color);
}

.class-management-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-xl);
  background-color: var(--white-color);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.class-management-header h1 {
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--font-color);
}

.back-btn {
  background: var(--secondary-color);
}

.class-management-main {
  padding: var(--spacing-xl);
  display: flex;
  justify-content: center;
}

.selection-card {
  width: 100%;
  max-width: 600px;
  padding: var(--spacing-xl);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.form-group {
  margin-bottom: var(--spacing-lg);
}

.form-group label {
  display: block;
  font-weight: 500;
  margin-bottom: var(--spacing-sm);
  color: var(--font-color);
}

.form-control {
  width: 100%;
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  border: 1px solid #ccc;
  font-size: 1rem;
}

.input-group {
  display: flex;
  gap: var(--spacing-md);
}

.input-group input {
  flex-grow: 1;
}

.proceed-btn {
  width: 100%;
  padding: var(--spacing-lg);
  font-size: 1.1rem;
}
</style>