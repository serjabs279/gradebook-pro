<template>
  <div class="modal-overlay" v-if="isOpen">
    <div class="modal-container">
      <div class="modal-header">
        <h3 class="modal-title">Add New Student</h3>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      <div class="modal-body">
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="studentName">Full Name</label>
            <input type="text" id="studentName" v-model="student.name" required class="form-control">
          </div>
          <div class="modal-footer">
            <button type="button" class="button cancel-btn" @click="closeModal">Cancel</button>
            <button type="submit" class="button save-btn">Add Student</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(['close', 'add-student']);

const student = ref({
  name: '',
});

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    // Reset form when modal opens
    student.value = { name: '' };
  }
});

const closeModal = () => {
  emit('close');
};

const handleSubmit = () => {
  // In a real app, you'd have more robust validation here
  if (student.value.name) {
    emit('add-student', { ...student.value });
    closeModal();
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex; justify-content: center; align-items: center;
  z-index: 1000;
}

.modal-container {
  background: white; 
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  width: 100%;
  max-width: 500px;
}

.modal-header {
  display: flex; justify-content: space-between; align-items: center;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.modal-title { font-size: 1.5rem; font-weight: 600; color: var(--font-color); margin: 0; }

.close-btn {
  background: none; border: none;
  font-size: 2rem; font-weight: 300; color: #9ca3af;
  cursor: pointer; line-height: 1;
  transition: color 0.2s ease;
}
.close-btn:hover { color: var(--font-color); }

.form-group { margin-bottom: var(--spacing-lg); }
.form-group label { display: block; font-weight: 500; margin-bottom: var(--spacing-sm); color: var(--font-color); }

.form-control {
  box-sizing: border-box; width: 100%;
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  border: 1px solid #ccc;
  font-size: 1rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(var(--primary-color-rgb), 0.3);
}

.modal-footer {
  display: flex; justify-content: flex-end; gap: var(--spacing-md);
  margin-top: var(--spacing-xl);
}

.cancel-btn { background-color: #e5e7eb; color: #374151; }
.save-btn { background-color: var(--primary-color); }

</style>
