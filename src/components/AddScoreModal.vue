<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-container compact-modal">
      <header class="modal-header">
        <h3 class="modal-title">{{ title }}</h3>
        <button class="close-button" @click="close">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
        </button>
      </header>

      <div class="modal-body">
        <div class="scores-list">
          <div v-if="activities.length === 0" class="empty-state">No activities defined. Add one below to get started.</div>
          <div v-for="activity in activities" :key="activity.id" class="score-card">
            <div v-if="editingActivityId !== activity.id" class="score-display">
              <div class="score-details">
                <span class="score-note">{{ activity.note }}</span>
                <span class="score-value">{{ activity.score === null || activity.score === undefined ? '-' : activity.score }} / {{ activity.hps }}</span>
              </div>
              <div class="score-actions">
                <button @click="startEditing(activity)" class="icon-button edit-btn" title="Edit Score">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                </button>
                <button @click="openDeleteConfirmation(activity.note)" class="icon-button delete-btn" title="Delete Activity for Class">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clip-rule="evenodd" /></svg>
                </button>
              </div>
            </div>
            <div v-else class="score-edit-form">
              <span class="edit-note-label">{{ editableActivity.note }} (HPS: {{ editableActivity.hps }})</span>
              <input type="number" v-model.number="editableActivity.score" placeholder="Score" class="form-input score-input">
              <button @click="handleUpdateScore" class="icon-button save-btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </button>
              <button @click="cancelEditing" class="icon-button cancel-btn">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
              </button>
            </div>
          </div>
        </div>
        
        <div class="add-score-form">
            <h4 class="add-title">Add New Activity</h4>
            <div class="form-row">
                <input type="text" v-model="newActivity.note" placeholder="Activity Name (e.g., WW1)" class="form-input note-input">
                <input type="number" v-model.number="newActivity.hps" placeholder="HPS" class="form-input hps-input">
                <input type="number" v-model.number="newActivity.score" placeholder="Score (optional)" class="form-input score-input">
                <button @click="handleAddNewActivity" class="button add-btn">Add for Class</button>
            </div>
             <p class="form-helper-text">Adding an activity here will add it for all students in this class section.</p>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal for Deletion -->
    <div v-if="isDeleteConfirmOpen" class="modal-overlay confirmation-overlay">
      <div class="confirmation-dialog">
        <p>Are you sure you want to delete this activity for the entire class?</p>
        <div class="confirmation-actions">
          <button @click="isDeleteConfirmOpen = false" class="button cancel-btn">Cancel</button>
          <button @click="confirmDelete" class="button confirm-btn">Yes, Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({ title: String, activities: Array, allStudentIds: Array });
const emit = defineEmits(['close', 'add-activity', 'update-score', 'delete-activity']);

const newActivity = ref({ score: null, hps: 100, note: '' });
const editingActivityId = ref(null);
const editableActivity = ref(null);
const isDeleteConfirmOpen = ref(false);
const activityToDelete = ref(null);

const handleAddNewActivity = () => {
  if (newActivity.value.hps > 0 && newActivity.value.note) {
    emit('add-activity', { ...newActivity.value });
    // Reset only the note and score, keep the HPS for the next entry.
    newActivity.value.note = '';
    newActivity.value.score = null;
  }
};

const startEditing = (activity) => {
  editingActivityId.value = activity.id;
  editableActivity.value = { ...activity };
};

const cancelEditing = () => {
  editingActivityId.value = null;
  editableActivity.value = null;
};

const handleUpdateScore = () => {
  if (editableActivity.value) {
    emit('update-score', editableActivity.value);
    cancelEditing();
  }
};

const openDeleteConfirmation = (activityNote) => {
  activityToDelete.value = activityNote;
  isDeleteConfirmOpen.value = true;
};

const confirmDelete = () => {
  if (activityToDelete.value) {
    emit('delete-activity', activityToDelete.value);
  }
  isDeleteConfirmOpen.value = false;
  activityToDelete.value = null;
};

const close = () => emit('close');
</script>

<style scoped>
.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: flex-start; z-index: 100; padding-top: 5%; }
.compact-modal { width: 95%; max-width: 550px; background-color: var(--white-color); border-radius: var(--border-radius-lg); box-shadow: 0 10px 25px rgba(0,0,0,0.15); display: flex; flex-direction: column; }

.modal-header { padding: var(--spacing-md) var(--spacing-lg); border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; }
.modal-title { font-size: 1.2rem; font-weight: 600; }
.close-button { background: none; border: none; cursor: pointer; color: #9ca3af; padding: 0; }
.close-button svg { width: 24px; height: 24px; }

.modal-body { padding: var(--spacing-lg); display: flex; flex-direction: column; gap: var(--spacing-lg); }
.scores-list { display: flex; flex-direction: column; gap: var(--spacing-sm); max-height: 45vh; overflow-y: auto; padding-right: 5px; margin-bottom: var(--spacing-md); }
.empty-state { text-align: center; color: #6b7280; padding: var(--spacing-xl) 0; font-style: italic; }

.score-card { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-sm) var(--spacing-md); background-color: #f9fafb; border-radius: var(--border-radius-md); border: 1px solid #e5e7eb; }
.score-display, .score-edit-form { display: flex; justify-content: space-between; align-items: center; width: 100%; gap: var(--spacing-sm); }

.score-details { flex-grow: 1; display: flex; flex-direction: column; }
.score-note { font-weight: 500; }
.score-value { color: #374151; font-size: 0.9rem; }

.score-actions { display: flex; gap: var(--spacing-sm); }
.icon-button { background: none; border: none; cursor: pointer; padding: 4px; border-radius: 50%; transition: background-color 0.2s; }
.icon-button svg { width: 20px; height: 20px; }
.edit-btn { color: #3b82f6; }
.edit-btn:hover { background-color: #dbeafe; }
.delete-btn { color: #ef4444; }
.delete-btn:hover { background-color: #fee2e2; }
.save-btn { color: #16a34a; }
.save-btn:hover { background-color: #dcfce7; }
.cancel-btn { color: #6b7280; }
.cancel-btn:hover { background-color: #f3f4f6; }

/* Edit Form */
.score-edit-form .edit-note-label { flex-grow: 1; font-weight: 500; }
.score-edit-form .score-input { max-width: 80px; }

/* Add Form */
.add-score-form { border-top: 1px solid #e5e7eb; padding-top: var(--spacing-lg); }
.add-title { font-size: 1.1rem; font-weight: 600; margin-bottom: var(--spacing-md); }
.add-score-form .form-row { display: grid; grid-template-columns: 1fr auto auto auto; gap: var(--spacing-sm); align-items: center; }
.add-score-form .note-input { flex-grow: 1; }
.add-score-form .score-input, .add-score-form .hps-input { max-width: 80px; }
.add-score-form .add-btn { flex-shrink: 0; padding: var(--spacing-sm) var(--spacing-md); }
.form-helper-text { font-size: 0.8rem; color: #6b7280; text-align: center; margin-top: var(--spacing-sm); }

/* Confirmation Modal for Deletion */
.confirmation-overlay { align-items: center; justify-content: center; padding-top: 0; }
.confirmation-dialog { background-color: var(--white-color); padding: var(--spacing-xl); border-radius: var(--border-radius-lg); box-shadow: 0 5px 15px rgba(0,0,0,0.2); text-align: center; max-width: 350px; }
.confirmation-dialog p { margin: 0 0 var(--spacing-lg); font-size: 1.1rem; }
.confirmation-actions { display: flex; justify-content: center; gap: var(--spacing-md); }
.confirmation-actions .confirm-btn { background-color: #ef4444; }
</style>
