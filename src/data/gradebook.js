import { ref, watch } from 'vue';

const gradebookData = JSON.parse(localStorage.getItem('gradebook')) || { settings: { ww: { name: 'Written Works', weight: 0.4 }, pt: { name: 'Performance Tasks', weight: 0.4 }, qa: { name: 'Quarterly Assessment', weight: 0.2 } } };
const gradebook = ref(gradebookData);

watch(gradebook, (newGradebook) => {
  localStorage.setItem('gradebook', JSON.stringify(newGradebook));
}, { deep: true });

export const getGradebook = () => gradebook;

export const initializeGradebookFor = (students) => {
    students.forEach(student => {
        if (!gradebook.value[student.id]) {
            gradebook.value[student.id] = {
                q1: { isFinalized: false },
                q2: { isFinalized: false },
                q3: { isFinalized: false },
                q4: { isFinalized: false },
            };
            Object.keys(gradebook.value.settings).forEach(key => {
                gradebook.value[student.id].q1[key] = { activities: [] };
                gradebook.value[student.id].q2[key] = { activities: [] };
                gradebook.value[student.id].q3[key] = { activities: [] };
                gradebook.value[student.id].q4[key] = { activities: [] };
            });
        }
    });
};

export function addActivityToClass(studentId, quarter, componentKey, activity, allStudentIds) {
    const firstStudent = allStudentIds[0];
    if (gradebook.value[firstStudent]?.[quarter]?.[componentKey]?.activities?.some(a => a.note === activity.note)) {
        console.error("Activity with this name already exists for the class.");
        alert("An activity with this name already exists. Please use a different name or edit the existing activity.");
        return;
    }

    allStudentIds.forEach(sId => {
        if (!gradebook.value[sId]) gradebook.value[sId] = { q1: {}, q2: {}, q3: {}, q4: {}, settings: gradebook.value.settings };
        if (!gradebook.value[sId][quarter]) gradebook.value[sId][quarter] = { isFinalized: false };
        if (!gradebook.value[sId][quarter][componentKey]) gradebook.value[sId][quarter][componentKey] = { activities: [] };

        const newActivity = {
            id: `${sId}-${activity.note.replace(/\s/g, '-')}-${Date.now()}`,
            note: activity.note,
            hps: activity.hps,
            score: sId === studentId ? activity.score : null
        };
        gradebook.value[sId][quarter][componentKey].activities.push(newActivity);
    });
}

export function updateScore(studentId, quarter, componentKey, updatedActivity) {
    const activities = gradebook.value[studentId]?.[quarter]?.[componentKey]?.activities;
    if (activities) {
        const index = activities.findIndex(act => act.id === updatedActivity.id);
        if (index !== -1) {
            activities[index] = updatedActivity;
        }
    }
}

export function deleteActivityFromClass(quarter, componentKey, activityNote, allStudentIds) {
    allStudentIds.forEach(sId => {
        const oldStudent = gradebook.value[sId];
        if (oldStudent?.[quarter]?.[componentKey]?.activities) {
            // Create a new activities array without the deleted activity.
            const newActivities = oldStudent[quarter][componentKey].activities.filter(act => act.note !== activityNote);
            
            // Create a new, updated student object to ensure reactivity is triggered.
            const newStudent = {
                ...oldStudent,
                [quarter]: {
                    ...oldStudent[quarter],
                    [componentKey]: {
                        ...oldStudent[quarter][componentKey],
                        activities: newActivities
                    }
                }
            };
            // Replace the old student object with the new one.
            gradebook.value[sId] = newStudent;
        }
    });
}

export const saveComponentWeights = (newWeights) => {
    gradebook.value.settings = newWeights;
};

export const transmuteGrade = (grade) => {
    if (grade >= 100) return 100;
    if (grade >= 98.4) return 99;
    if (grade >= 96.8) return 98;
    if (grade >= 95.2) return 97;
    if (grade >= 93.6) return 96;
    if (grade >= 92.0) return 95;
    if (grade >= 90.4) return 94;
    if (grade >= 88.8) return 93;
    if (grade >= 87.2) return 92;
    if (grade >= 85.6) return 91;
    if (grade >= 84.0) return 90;
    if (grade >= 82.4) return 89;
    if (grade >= 80.8) return 88;
    if (grade >= 79.2) return 87;
    if (grade >= 77.6) return 86;
    if (grade >= 76.0) return 85;
    if (grade >= 74.4) return 84;
    if (grade >= 72.8) return 83;
    if (grade >= 71.2) return 82;
    if (grade >= 69.6) return 81;
    if (grade >= 68.0) return 80;
    if (grade >= 66.4) return 79;
    if (grade >= 64.8) return 78;
    if (grade >= 63.2) return 77;
    if (grade >= 61.6) return 76;
    if (grade >= 60.0) return 75;
    if (grade < 60) return 60; 
    return Math.floor(grade);
};

export const finalizeQuarter = (quarter, studentIds) => {
    studentIds.forEach(id => {
        if (gradebook.value[id] && gradebook.value[id][quarter]) {
            gradebook.value[id][quarter].isFinalized = true;
        }
    });
};