<template>
  <div v-if="isVisible" class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <h3 class="modal-title">Edit {{ groupingTerm }} Name</h3>
      <form @submit.prevent="submitUpdate">
        <div class="form-group">
          <label :for="`edit-${groupingTerm}-name`">New Name</label>
          <input
            :id="`edit-${groupingTerm}-name`"
            v-model.trim="newName"
            type="text"
            class="form-control"
            required
            :placeholder="`Enter new ${groupingTerm.toLowerCase()} name`"
          />
        </div>
        <div class="modal-actions">
          <button type="button" class="button cancel-btn" @click="close">Cancel</button>
          <button type="submit" class="button save-btn">Update</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  isVisible: { type: Boolean, required: true },
  groupingTerm: { type: String, required: true },
  currentName: { type: String, default: '' },
});

const emit = defineEmits(['close', 'update']);

const newName = ref('');

watch(() => props.currentName, (val) => {
  newName.value = val;
});

const close = () => {
  emit('close');
};

const submitUpdate = () => {
  if (newName.value && newName.value !== props.currentName) {
    emit('update', newName.value);
  }
  close();
};
</script>

<style scoped>
.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.6); display: flex; justify-content: center; align-items: center; z-index: 1000; }
.modal-content { background-color: white; padding: var(--spacing-xl); border-radius: var(--border-radius-lg); box-shadow: 0 5px 15px rgba(0,0,0,0.3); width: 100%; max-width: 450px; }
.modal-title { font-size: 1.5rem; font-weight: 600; margin-bottom: var(--spacing-lg); color: var(--font-color); }
.form-group { margin-bottom: var(--spacing-lg); }
.form-group label { display: block; font-weight: 500; margin-bottom: var(--spacing-sm); }
.form-control { width: 100%; padding: var(--spacing-md); border-radius: var(--border-radius-md); border: 1px solid #ccc; font-size: 1rem; box-sizing: border-box; }
.modal-actions { display: flex; justify-content: flex-end; gap: var(--spacing-md); margin-top: var(--spacing-xl); }
.cancel-btn { background-color: var(--gray-color); color: var(--font-color); }
.save-btn { background-color: var(--primary-color); }
</style>
