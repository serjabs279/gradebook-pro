<template>
  <div class="roster-container">
    <div class="print-header">
        <h1>{{ subjectName }}</h1>
    </div>
    <header class="roster-header">
      <div class="header-title">
        <h1 class="app-title">Gradebook Pro</h1>
        <span class="page-title">/ {{ subjectName }} / {{ gradeLevel }}-{{ section }}</span>
      </div>
      <nav>
        <button @click="goBackToClassManagement" class="button back-btn">Back</button>
      </nav>
    </header>

    <main class="roster-main">
      <div class="card roster-card">
        <div class="roster-toolbar">
          <h2 class="roster-title">Grading Sheet</h2>
          <div class="controls">
            <div class="quarter-selector">
              <button v-for="q in quarters" :key="q" @click="currentQuarter = `q${q}`" :class="{ active: currentQuarter === `q${q}` }">
                Quarter {{ q }}
              </button>
            </div>
            <div class="settings-dropdown">
              <button @click="toggleWeightsEditor" class="button edit-weights-btn" :disabled="isCurrentQuarterFinalized">Edit Weights</button>
              <div v-if="isEditingWeights" class="settings-panel">
                <div class="panel-header">Set Component Weights</div>
                <div class="weights-inputs">
                  <div v-for="(comp, key) in editableWeights" :key="key" class="weight-input-group">
                    <label :for="`weight-${key}`">{{ comp.name }}</label>
                    <input :id="`weight-${key}`" type="number" v-model.number="comp.weight" min="0" max="100" step="1">
                  </div>
                </div>
                <div class="panel-footer">
                    <div class="total-weight" :class="{ invalid: totalWeight !== 100 }">Total: {{ totalWeight }}%</div>
                    <div class="actions">
                        <button @click="cancelEditWeights" class="button cancel-btn">Cancel</button>
                        <button @click="saveWeights" :disabled="totalWeight !== 100" class="button save-btn">Save</button>
                    </div>
                </div>
              </div>
            </div>
            <button @click="printGrades" class="button print-btn">Print</button>
            <button @click="openFinalizeModal" class="button finalize-btn" :disabled="isCurrentQuarterFinalized">
              <span v-if="isCurrentQuarterFinalized">Grades Finalized</span>
              <span v-else>Finalize Grades</span>
            </button>
          </div>
        </div>

        <div class="table-wrapper" v-if="currentQuarter">
          <table class="roster-table">
            <thead>
              <tr>
                <th class="student-name-header">Student Name</th>
                <th v-for="(component, key) in components" :key="key" class="component-header">{{ component.name }} ({{ (component.weight * 100).toFixed(0) }}%)</th>
                <th class="final-grade-header">Final Grade</th>
                <th class="remarks-header">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="student in students" :key="student.id">
                <td class="student-name-cell">{{ student.name }}</td>
                <td v-for="(component, key) in components" :key="key" class="grade-cell">
                    <div class="component-score">
                        <span class="score-display">{{ getComponentTotal(student.id, currentQuarter, key) }}</span>
                        <button class="button icon-action-btn manage-scores-btn" @click="openScoreModal(student.id, key, component.name)" :disabled="isCurrentQuarterFinalized" title="Manage Scores">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                            </svg>
                        </button>
                    </div>
                </td>
                <td class="final-grade-cell">{{ getFinalGrade(student.id) ?? '-' }}</td>
                <td class="remarks-cell"><span :class="['remarks-pill', getRemarks(student.id).toLowerCase()]">{{ getRemarks(student.id) }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <div class="print-footer">
        <p>Teacher: Mr. John Doe</p>
    </div>

    <AddScoreModal v-if="isModalOpen" :title="modalData.title" :activities="modalActivities" :allStudentIds="allStudentIds" @close="closeScoreModal" @add-activity="addNewActivity" @update-score="updateExistingScore" @delete-activity="deleteExistingActivity" />

    <div v-if="isFinalizeModalOpen" class="modal-overlay">
      <div class="modal-container confirmation-modal">
        <div class="modal-header">
          <h3 class="modal-title">Finalize Quarter Grades</h3>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to finalize the grades for this quarter? This action cannot be undone, and all scores will be locked.</p>
        </div>
        <div class="modal-footer">
          <button @click="closeFinalizeModal" class="button cancel-btn">Cancel</button>
          <button @click="handleFinalize" class="button confirm-btn">Confirm & Finalize</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getStudentsForClass } from '../data/students.js';
import { initializeGradebookFor, getGradebook, addActivityToClass, updateScore, deleteActivityFromClass, saveComponentWeights, transmuteGrade, finalizeQuarter } from '../data/gradebook.js';
import AddScoreModal from '../components/AddScoreModal.vue';

const route = useRoute();
const router = useRouter();
const props = defineProps({ subjectCode: String, gradeLevel: [String, Number], section: String });

const allStudentIds = computed(() => students.value.map(s => s.id));
const students = ref(getStudentsForClass(props.gradeLevel, props.section));
const gradebook = getGradebook();
initializeGradebookFor(students.value);

const components = computed(() => gradebook.value.settings);
const isEditingWeights = ref(false);
const editableWeights = ref(null);
const isFinalizeModalOpen = ref(false);

const isCurrentQuarterFinalized = computed(() => {
  if (!students.value.length || !currentQuarter.value) return false;
  const firstStudentId = students.value[0].id;
  return gradebook.value[firstStudentId]?.[currentQuarter.value]?.isFinalized || false;
});

const totalWeight = computed(() => {
  if (!editableWeights.value) return 0;
  return Math.round(Object.values(editableWeights.value).reduce((sum, comp) => sum + (Number(comp.weight) || 0), 0));
});

const openWeightsEditor = () => {
  editableWeights.value = JSON.parse(JSON.stringify(components.value));
  for(const key in editableWeights.value) {
      editableWeights.value[key].weight = (editableWeights.value[key].weight || 0) * 100;
  }
  isEditingWeights.value = true;
};

const toggleWeightsEditor = () => {
    if (isEditingWeights.value) {
        isEditingWeights.value = false;
    } else {
        openWeightsEditor();
    }
};

const saveWeights = () => {
  const newWeights = JSON.parse(JSON.stringify(editableWeights.value));
  for(const key in newWeights) {
      newWeights[key].weight = (newWeights[key].weight || 0) / 100;
  }
  saveComponentWeights(newWeights);
  isEditingWeights.value = false;
};

const cancelEditWeights = () => {
  isEditingWeights.value = false;
};

const printGrades = () => {
  window.print();
};

const openFinalizeModal = () => { isFinalizeModalOpen.value = true; };
const closeFinalizeModal = () => { isFinalizeModalOpen.value = false; };

const handleFinalize = () => {
  finalizeQuarter(currentQuarter.value, students.value.map(s => s.id));
  closeFinalizeModal();
};

const isShs = computed(() => props.subjectCode.startsWith('SHS-'));
const semester = computed(() => route.query.semester || '1st Semester');
const quarters = computed(() => isShs.value ? (semester.value === '1st Semester' ? [1, 2] : [3, 4]) : [1, 2, 3, 4]);
const currentQuarter = ref('');

const isModalOpen = ref(false);
const modalData = ref({ studentId: null, componentKey: null, title: '' });

onMounted(() => {
  if (quarters.value.length > 0) currentQuarter.value = `q${quarters.value[0]}`;
});

const getSafe = (obj, path) => path.reduce((xs, x) => (xs && xs[x] !== undefined && xs[x] !== null) ? xs[x] : null, obj);

const modalActivities = computed(() => {
    if (!isModalOpen.value) return [];
    const { studentId, componentKey } = modalData.value;
    return getSafe(gradebook.value, [studentId, currentQuarter.value, componentKey, 'activities']) || [];
});

const openScoreModal = (studentId, componentKey, componentName) => {
  const studentName = getSafe(students.value.find(s => s.id === studentId), ['name']) || 'Student';
  modalData.value = { studentId, componentKey, title: `Manage ${componentName} for ${studentName}` };
  isModalOpen.value = true;
};

const closeScoreModal = () => {
    isModalOpen.value = false;
};

const addNewActivity = (activity) => {
    const { studentId, componentKey } = modalData.value;
    if (studentId && componentKey) {
        addActivityToClass(studentId, currentQuarter.value, componentKey, activity, allStudentIds.value);
    }
};

const updateExistingScore = (activity) => {
  const { studentId, componentKey } = modalData.value;
  if (studentId && componentKey) {
      updateScore(studentId, currentQuarter.value, componentKey, activity);
  }
};

const deleteExistingActivity = (activityNote) => {
  const { componentKey } = modalData.value;
  if (componentKey && activityNote) {
    deleteActivityFromClass(currentQuarter.value, componentKey, activityNote, allStudentIds.value);
  }
};

const getComponentTotal = (studentId, quarter, componentKey) => {
    const activities = getSafe(gradebook.value, [studentId, quarter, componentKey, 'activities']);
    if (!Array.isArray(activities) || activities.length === 0) return '-';
    const totalScore = activities.reduce((sum, act) => sum + (getSafe(act, ['score']) || 0), 0);
    const totalHps = activities.reduce((sum, act) => sum + (getSafe(act, ['hps']) || 0), 0);
    return totalHps > 0 ? `${totalScore} / ${totalHps}` : '-';
};

const getQuarterlyGrade = (studentId, quarter) => {
  if (!quarter) return null;
  const quarterGrades = getSafe(gradebook.value, [studentId, quarter]);
  if (!quarterGrades) return null;

  let totalPercentage = 0;
  let anyComponentHasScore = false;

  for (const key in components.value) {
    const comp = components.value[key];
    const activities = getSafe(quarterGrades, [key, 'activities']);

    if (Array.isArray(activities) && activities.length > 0) {
        anyComponentHasScore = true;
        const totalScore = activities.reduce((sum, act) => sum + (getSafe(act, ['score']) || 0), 0);
        const totalHps = activities.reduce((sum, act) => sum + (getSafe(act, ['hps']) || 0), 0);
        if (totalHps > 0) {
            totalPercentage += (totalScore / totalHps) * comp.weight;
        }
    }
  }
  return anyComponentHasScore ? transmuteGrade(totalPercentage * 100) : null;
};

const getFinalGrade = (studentId) => {
    const allQuarters = isShs.value ? (semester.value === '1st Semester' ? ['q1', 'q2'] : ['q3', 'q4']) : ['q1', 'q2', 'q3', 'q4'];
    const quarterlyGrades = allQuarters.map(q => getQuarterlyGrade(studentId, q));
    const validGrades = quarterlyGrades.filter(g => g !== null);
    if (validGrades.length === 0) return null;
    const sum = validGrades.reduce((a, b) => a + b, 0);
    return Math.round(sum / validGrades.length);
};

const getRemarks = (studentId) => {
  const finalGrade = getFinalGrade(studentId);
  if (finalGrade === null) return '-';
  return finalGrade >= 75 ? 'Passed' : 'Failed';
};

const subjectName = computed(() => props.subjectCode.replace(/^(SHS-|JHS-)/, ''));

const goBackToClassManagement = () => {
  const basePath = isShs.value ? '/teacher/shs' : '/teacher/jhs';
  router.push(`${basePath}/class-management/${props.subjectCode}`);
};
</script>

<style scoped>
/* New Icon Button Style */
.icon-action-btn {
    background-color: transparent;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    padding: var(--spacing-sm);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-color);
    transition: all 0.2s ease-in-out;
    width: 36px;
    height: 36px;
}
.icon-action-btn:hover {
    background-color: var(--primary-color-light);
    transform: scale(1.1);
    box-shadow: 0 0 10px 2px rgba(var(--primary-color-rgb), 0.3);
}
.icon-action-btn:disabled { 
    background-color: transparent;
    color: #9ca3af; 
    cursor: not-allowed; 
    transform: none;
    box-shadow: none;
}
.icon-action-btn svg { width: 20px; height: 20px; }

.component-score { display: flex; align-items: center; justify-content: center; gap: var(--spacing-md); }
.score-display { font-weight: 500; min-width: 60px; text-align: right; }

/* Other styles */
.roster-container { min-height: 100vh; background-color: var(--background-color); }
.roster-header { display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-md) var(--spacing-xl); background-color: var(--white-color); box-shadow: 0 2px 4px rgba(0,0,0,0.05); position: sticky; top: 0; z-index: 10; }
.header-title { display: flex; align-items: baseline; }
.app-title { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
.page-title { font-size: 1.25rem; color: var(--font-color); margin-left: var(--spacing-sm); font-weight: 500; }
.back-btn { background-color: var(--secondary-color); }

.roster-main { padding: var(--spacing-xl); }
.roster-card { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05); max-width: 1400px; margin: 0 auto; }

.roster-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg); padding-bottom: var(--spacing-lg); border-bottom: 1px solid #e5e7eb; }
.roster-title { font-size: 1.75rem; font-weight: 600; color: var(--font-color); }
.controls { display: flex; align-items: center; gap: var(--spacing-md); }

.quarter-selector { display: inline-flex; border-radius: var(--border-radius-lg); overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.quarter-selector button { padding: var(--spacing-md) var(--spacing-lg); border: none; background-color: var(--white-color); color: var(--font-color); cursor: pointer; transition: all 0.2s ease-in-out; font-size: 1rem; font-weight: 500; border-left: 1px solid #e5e7eb; }
.quarter-selector button:first-child { border-left: none; }
.quarter-selector button.active { background-color: var(--primary-color); color: var(--white-color); font-weight: 600; }

.settings-dropdown { position: relative; }
.edit-weights-btn { background-color: var(--secondary-color); }
.edit-weights-btn:disabled { background-color: #d1d5db; cursor: not-allowed; }

.settings-panel { position: absolute; top: calc(100% + 10px); right: 0; background-color: var(--white-color); border-radius: var(--border-radius-lg); box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05); z-index: 20; width: 320px; border: 1px solid #e5e7eb; }
.panel-header { padding: var(--spacing-lg); font-size: 1.1rem; font-weight: 600; border-bottom: 1px solid #e5e7eb; color: var(--font-color); }
.weights-inputs { padding: var(--spacing-lg); display: grid; gap: var(--spacing-md); }
.weight-input-group { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: var(--spacing-md); }
.weight-input-group label { font-weight: 500; }
.weight-input-group input { width: 70px; padding: var(--spacing-sm); border-radius: var(--border-radius-md); border: 1px solid #d1d5db; text-align: right; }

.panel-footer { padding: var(--spacing-lg); border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; background-color: #f9fafb; }
.total-weight { font-weight: 600; font-size: 1.1rem; }
.total-weight.invalid { color: #ef4444; }
.actions { display: flex; gap: var(--spacing-sm); }
.cancel-btn { background-color: #d1d5db; }
.save-btn { background-color: var(--primary-color); }
.save-btn:disabled { background-color: #9ca3af; cursor: not-allowed; }

.print-btn { background-color: #3b82f6; }
.finalize-btn { background-color: var(--accent-color); font-weight: 600; }
.finalize-btn:disabled { background-color: #4ade80; color: var(--white-color); cursor: not-allowed; opacity: 1; }

.table-wrapper { overflow-x: auto; }
.roster-table { width: 100%; border-collapse: collapse; font-size: 1rem; }
.roster-table th, .roster-table td { padding: var(--spacing-lg); text-align: center; border-bottom: 1px solid #e5e7eb; vertical-align: middle; }
.student-name-header, .student-name-cell { text-align: left; position: sticky; left: 0; z-index: 2; background-color: #f9fafb; }
.student-name-cell { background-color: var(--white-color); }

.print-header, .print-footer { display: none; }

/* Modal Styles */
.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 100; }
.modal-container { background-color: var(--white-color); border-radius: var(--border-radius-lg); padding: var(--spacing-xl); box-shadow: 0 10px 25px rgba(0,0,0,0.15); width: 100%; }
.confirmation-modal { max-width: 450px; text-align: center; }
.modal-header { margin-bottom: var(--spacing-md); }
.modal-title { font-size: 1.5rem; font-weight: 600; }
.modal-body p { font-size: 1.1rem; color: #333; margin-bottom: var(--spacing-xl); }
.modal-footer { display: flex; justify-content: center; gap: var(--spacing-lg); }
.confirm-btn { background-color: #dc3545; }

@media print {
  .roster-header, .roster-toolbar, .manage-scores-btn, .back-btn, .settings-dropdown, .finalize-btn, .print-btn, .component-header, .grade-cell, .remarks-header, .remarks-cell {
    display: none !important;
  }
  .roster-card { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none; border: none; padding: 0; }
  .roster-table { font-size: 12pt; }
  .roster-table th, .roster-table td { padding: 10px; }
  .print-header, .print-footer { display: block !important; position: fixed; left: 0; right: 0; text-align: center; font-size: 14pt; }
  .print-header { top: 20px; font-weight: bold; }
  .print-footer { bottom: 20px; }
  body * { visibility: hidden; }
  .roster-card, .roster-card * { visibility: visible; }
}
</style>
