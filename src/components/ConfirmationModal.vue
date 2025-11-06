<template>
  <div v-if="isVisible" class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <h3 class="modal-title">{{ title }}</h3>
      <p class="modal-message">{{ message }}</p>
      <div class="modal-actions">
        <button type="button" class="button cancel-btn" @click="close">Cancel</button>
        <button type="button" class="button confirm-btn" @click="confirm">Confirm</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isVisible: { type: Boolean, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
});

const emit = defineEmits(['close', 'confirm']);

const close = () => {
  emit('close');
};

const confirm = () => {
  emit('confirm');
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
  background-color: white;
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  width: 100%;
  max-width: 450px;
  text-align: center;
}
.modal-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: var(--spacing-md);
  color: var(--font-color);
}
.modal-message {
  font-size: 1.1rem;
  color: #6B7280;
  margin-bottom: var(--spacing-xl);
}
.modal-actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
}
.cancel-btn {
  background-color: var(--gray-color);
  color: var(--font-color);
}
.confirm-btn {
  background-color: #ef4444; /* Red for confirmation of a destructive action */
}
</style>