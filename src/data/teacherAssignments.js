// This file acts as a mock database for storing a teacher's class assignments.
// In a real application, this would be tied to a specific logged-in teacher.
import { reactive } from 'vue';

// This mock data simulates the classes a teacher has created.
// JHS subjects have a flat array of classes.
// SHS subjects are nested by semester.
export const teacherAssignments = reactive({
  // Example for JHS:
  // 'JHS-Mathematics': [
  //   { gradeLevel: 7, section: 'Section A' },
  // ],
  // Example for SHS:
  // 'SHS-PRECAL': {
  //   '1st Semester': [{ gradeLevel: 11, section: 'STEM A' }],
  //   '2nd Semester': [],
  // }
});

/**
 * Adds a new class assignment to a subject. For SHS, it's semester-specific.
 * @param {string} subjectCode - The subject's unique code.
 * @param {string | number} gradeLevel - The selected grade level.
 * @param {string} section - The selected section.
 * @param {string} [semester] - The semester for SHS subjects ('1st Semester' or '2nd Semester').
 */
export function assignClassToSubject(subjectCode, gradeLevel, section, semester) {
  const isShs = subjectCode.startsWith('SHS-');

  if (isShs) {
    if (!semester) {
      console.error('Semester is required for SHS subjects.');
      return;
    }
    // Initialize the subject entry for SHS if it doesn't exist
    if (!teacherAssignments[subjectCode]) {
      teacherAssignments[subjectCode] = {
        '1st Semester': [],
        '2nd Semester': [],
      };
    }
    // Check for duplicates within the specific semester
    const alreadyExists = teacherAssignments[subjectCode][semester].some(
      (c) => c.gradeLevel == gradeLevel && c.section === section
    );

    if (!alreadyExists) {
      teacherAssignments[subjectCode][semester].push({ gradeLevel, section });
    }
  } else {
    // JHS logic remains the same
    if (!teacherAssignments[subjectCode]) {
      teacherAssignments[subjectCode] = [];
    }
    const alreadyExists = teacherAssignments[subjectCode].some(
      (c) => c.gradeLevel == gradeLevel && c.section === section
    );

    if (!alreadyExists) {
      teacherAssignments[subjectCode].push({ gradeLevel, section });
    }
  }
}

/**
 * Retrieves all assigned classes for a given subject code and semester.
 * @param {string} subjectCode - The subject's unique code.
 * @param {string} [semester] - The semester for SHS subjects.
 * @returns {Array} An array of assigned class objects, or an empty array if none are found.
 */
export function getAssignedClasses(subjectCode, semester) {
  const isShs = subjectCode.startsWith('SHS-');
  
  if (isShs) {
    if (!semester) {
      return []; 
    }
    return teacherAssignments[subjectCode]?.[semester] || [];
  }
  
  // For JHS subjects
  return teacherAssignments[subjectCode] || [];
}
