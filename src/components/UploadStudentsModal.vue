<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <header class="modal-header">
        <h3>Upload Student CSV</h3>
        <button class="close-btn" @click="close">&times;</button>
      </header>
      <main class="modal-body">
        <p class="instructions">
          Select a CSV file to upload. The file should have a single column with the header <strong>Student Name</strong>.
        </p>
        <div class="file-input-wrapper">
          <input type="file" id="csv-file" @change="handleFileSelect" accept=".csv" class="file-input-hidden"/>
          <label for="csv-file" class="file-input-label">
            <span v-if="!selectedFile">Choose a file...</span>
            <span v-else>{{ selectedFile.name }}</span>
          </label>
        </div>
        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
      </main>
      <footer class="modal-footer">
        <button class="button cancel-btn" @click="close">Cancel</button>
        <button class="button upload-btn" @click="uploadFile" :disabled="!selectedFile || isLoading">
          <span v-if="isLoading">Uploading...</span>
          <span v-else>Upload & Add Students</span>
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Papa from 'papaparse';

const emit = defineEmits(['close', 'upload']);

const selectedFile = ref(null);
const errorMessage = ref('');
const isLoading = ref(false);

const handleFileSelect = (event) => {
  errorMessage.value = '';
  const file = event.target.files[0];
  if (file && file.type === 'text/csv') {
    selectedFile.value = file;
  } else {
    selectedFile.value = null;
    errorMessage.value = 'Please select a valid .csv file.';
  }
};

const uploadFile = () => {
  if (!selectedFile.value) {
    errorMessage.value = 'Please select a file first.';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  Papa.parse(selectedFile.value, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      isLoading.value = false;
      if (results.errors.length) {
        errorMessage.value = 'Error parsing CSV: ' + results.errors[0].message;
        return;
      }
      
      if (!results.meta.fields.includes('Student Name')) {
        errorMessage.value = 'CSV must have a \'Student Name\' column.';
        return;
      }

      const studentNames = results.data.map(row => row['Student Name']).filter(name => name);
      emit('upload', studentNames);
      close();
    },
    error: (error) => {
        isLoading.value = false;
        errorMessage.value = `An error occurred: ${error.message}`;
    }
  });
};

const close = () => {
  emit('close');
};
</script>

<style scoped>
/* Using styles consistent with AddStudentModal */
.modal-overlay { /* ... same as AddStudentModal ... */ }
.modal-content { /* ... same as AddStudentModal ... */ }
.modal-header { /* ... same as AddStudentModal ... */ }
.modal-body { /* ... same as AddStudentModal ... */ }
.modal-footer { /* ... same as AddStudentModal ... */ }

.instructions { margin-bottom: var(--spacing-lg); color: #4b5563; text-align: center; }
.file-input-wrapper { margin-bottom: var(--spacing-md); }
.file-input-hidden { display: none; }

.file-input-label {
  display: block;
  padding: var(--spacing-lg);
  border: 2px dashed #d1d5db;
  border-radius: var(--border-radius-md);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.file-input-label:hover {
  border-color: var(--primary-color);
  background-color: #f3f4f6;
}

.error-message { color: #ef4444; font-weight: 500; text-align: center; }
.upload-btn { background-color: var(--accent-color); }
</style>
