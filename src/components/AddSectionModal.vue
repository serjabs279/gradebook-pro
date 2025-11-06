<template>
  <div v-if="isVisible" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <header class="modal-header">
        <h2>Add New {{ groupingTerm }}</h2>
        <button @click="closeModal" class="close-btn">&times;</button>
      </header>
      <main class="modal-body">
        <div class="form-group">
          <label :for="`new-${groupingTerm.toLowerCase()}-name`">{{ groupingTerm }} Name</label>
          <input
            :id="`new-${groupingTerm.toLowerCase()}-name`"
            v-model.trim="newName"
            :placeholder="`Enter the name of the new ${groupingTerm.toLowerCase()}`"
            @keyup.enter="create"
            class="form-control"
          />
        </div>
      </main>
      <footer class="modal-footer">
        <button @click="closeModal" class="button cancel-btn">Cancel</button>
        <button @click="create" :disabled="!newName" class="button create-btn">Create</button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  isVisible: {
    type: Boolean,
    required: true,
  },
  groupingTerm: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['close', 'create']);

const newName = ref('');

const closeModal = () => {
  newName.value = '';
  emit('close');
};

const create = () => {
  if (newName.value) {
    emit('create', newName.value);
    closeModal();
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: var(--white-color);
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  width: 90%;
  max-width: 500px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid #eee;
}

.modal-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--primary-color);
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  font-weight: 300;
  cursor: pointer;
  color: #888;
}

.modal-body .form-group {
  margin-bottom: var(--spacing-lg);
}

.modal-body label {
  display: block;
  font-weight: 500;
  margin-bottom: var(--spacing-sm);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xl);
}

.cancel-btn {
  background-color: #ccc;
}

.create-btn {
  background-color: var(--primary-color);
}
</style>