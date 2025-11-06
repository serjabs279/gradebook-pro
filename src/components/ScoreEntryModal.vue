<!-- The template section defines the HTML structure of the modal. -->
<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-content card">
      <!-- Modal Header -->
      <header class="modal-header">
        <h2>Edit Scores for {{ title }}</h2>
        <p>Student: <strong>{{ studentName }}</strong> | Quarter: <strong>{{ quarter.toUpperCase() }}</strong></p>
      </header>

      <!-- Modal Body -->
      <main class="modal-body">
        <div class="activities-list">
          <!-- Loop through each activity. The index is crucial for managing state. -->
          <div v-for="(activity, index) in localComponentData.activities" :key="index" class="activity-entry">
            <div class="activity-header">
              <span class="activity-label">Activity {{ index + 1 }}</span>
              <button class="remove-btn" @click="removeActivity(index)">&times;</button>
            </div>
            <div class="activity-inputs">
              <div class="score-group">
                <input type="number" class="score-input" :value="activity.score" @input="handleScoreInput(index, $event.target.value, 'score')" placeholder="Score">
                <span class="hps-divider">/</span>
                <input type="number" class="hps-input" :value="activity.hps" @input="handleScoreInput(index, $event.target.value, 'hps')" placeholder="HPS">
              </div>
              <div class="note-group">
                <input type="text" class="note-input" :value="activity.note" @input="handleNoteInput(index, $event.target.value)" placeholder="Add a note (e.g., absent, late submission)">
              </div>
            </div>
            <div class="activity-meta">
              <p v-if="activity.encodedDate">Score encoded: {{ formatDate(activity.encodedDate) }}</p>
              <p v-if="activity.noteDate">Note recorded: {{ formatDate(activity.noteDate) }}</p>
            </div>
          </div>
        </div>
        <button class="button add-activity-btn" @click="addActivity">+ Add Activity</button>
      </main>

      <!-- Modal Footer -->
      <footer class="modal-footer">
        <button class="button cancel-btn" @click="close">Cancel</button>
        <button class="button save-btn" @click="save">Save Changes</button>
      </footer>
    </div>
  </div>
</template>

<!-- The script setup section defines the component's logic. -->
<script setup>
import { ref } from 'vue';

const props = defineProps({
  studentName: String,
  quarter: String,
  title: String,
  componentData: Object, // Updated from 'scores' to 'componentData'
});

const emit = defineEmits(['close', 'save']);

// Use a more descriptive name for the local, editable copy of the data.
const localComponentData = ref(JSON.parse(JSON.stringify(props.componentData)));

// --- Activity Management ---

const addActivity = () => {
  // Add a new, complete activity object to the list.
  localComponentData.value.activities.push({
    score: null,
    hps: null,
    note: '',
    encodedDate: null,
    noteDate: null,
  });
};

const removeActivity = (index) => {
  localComponentData.value.activities.splice(index, 1);
};

// --- Input Handlers with Date Stamping ---

const handleScoreInput = (index, value, type) => {
  const activity = localComponentData.value.activities[index];
  activity[type] = value ? Number(value) : null;
  activity.encodedDate = new Date().toISOString(); // Set timestamp on score change
};

const handleNoteInput = (index, value) => {
  const activity = localComponentData.value.activities[index];
  activity.note = value;
  activity.noteDate = new Date().toISOString(); // Set timestamp on note change
};

// --- Date Formatting ---

const formatDate = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' });
};

// --- Modal Actions ---

const save = () => {
  emit('save', localComponentData.value);
};

const close = () => {
  emit('close');
};
</script>


<!-- The style section is updated to accommodate the new layout with notes and metadata. -->
<style scoped>
.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 1000; }
.modal-content { width: 90%; max-width: 550px; padding: 0; }
.modal-header { padding: var(--spacing-lg) var(--spacing-xl); border-bottom: 1px solid #eee; }
.modal-header h2 { margin: 0; font-size: 1.5rem; color: var(--primary-color); }
.modal-header p { margin: var(--spacing-sm) 0 0; color: #555; }
.modal-body { padding: var(--spacing-xl); max-height: 65vh; overflow-y: auto; }
.activities-list { display: flex; flex-direction: column; gap: var(--spacing-lg); }

.activity-entry {
  background-color: #f9f9f9;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-md);
  border: 1px solid #eee;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
}

.activity-label { font-weight: 600; font-size: 1.1rem; color: var(--primary-color-dark); }
.remove-btn { background: none; border: none; font-size: 1.6rem; color: #dc3545; cursor: pointer; padding: 0 var(--spacing-sm); line-height: 1; }

.activity-inputs {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--spacing-lg);
  align-items: center;
}

.score-group { display: flex; align-items: center; gap: var(--spacing-sm); }
.score-input, .hps-input { width: 70px; padding: var(--spacing-sm); text-align: center; }
.hps-divider { font-size: 1.2rem; font-weight: bold; }

.note-group { display: flex; }
.note-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
}

.activity-meta {
  margin-top: var(--spacing-md);
  font-size: 0.8rem;
  color: #777;
  text-align: right;
}

.activity-meta p {
  margin: 0;
  padding: 0;
}

.add-activity-btn { margin-top: var(--spacing-xl); width: 100%; }
.modal-footer { display: flex; justify-content: flex-end; padding: var(--spacing-lg) var(--spacing-xl); border-top: 1px solid #eee; gap: var(--spacing-md); }
.cancel-btn { background-color: #6c757d; }
.save-btn { background-color: var(--primary-color); }

/* Common input styles */
.score-input, .hps-input, .note-input {
  border: 1px solid #ccc;
  border-radius: var(--border-radius-sm);
  font-size: 1rem;
}
</style>
