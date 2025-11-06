
import { reactive } from 'vue';

// This file acts as a mock database for students, organized by grade and section.

// A reactive, nested object to store students.
// Structure: { gradeLevel: { section: [student, ...] } }
const studentsByClass = reactive({
  7: {
    'Section A': [
      { id: 1, name: 'John Lloyd Cruz' },
      { id: 2, name: 'Bea Alonzo' },
      { id: 3, name: 'Sarah Geronimo' },
    ],
    'Section B': [
      { id: 4, name: 'Daniel Padilla' },
      { id: 5, name: 'Kathryn Bernardo' },
    ],
  },
  8: {
    'Section A': [
      { id: 11, name: 'Angel Locsin' },
      { id: 12, name: 'Marian Rivera' },
    ],
  },
  11: {
    'STEM': [
        { id: 101, name: 'James Reid' },
        { id: 102, name: 'Nadine Lustre' },
    ],
    'HUMSS': [
        { id: 103, name: 'Liza Soberano' },
        { id: 104, name: 'Enrique Gil' },
    ],
  },
  12: {
    'ABM': [
        { id: 105, name: 'Vice Ganda' },
    ],
  }
});

// Function to get the next unique student ID
function getNextId() {
  let maxId = 0;
  for (const grade in studentsByClass) {
    for (const section in studentsByClass[grade]) {
      studentsByClass[grade][section].forEach(student => {
        if (student.id > maxId) {
          maxId = student.id;
        }
      });
    }
  }
  return maxId + 1;
}


/**
 * Adds a new, empty section or strand to a specific grade level.
 * @param {string|number} gradeLevel The grade level.
 * @param {string} sectionName The name of the new section or strand.
 */
export function addSection(gradeLevel, sectionName) {
  if (!studentsByClass[gradeLevel]) {
    studentsByClass[gradeLevel] = {};
  }
  if (!studentsByClass[gradeLevel][sectionName]) {
    studentsByClass[gradeLevel][sectionName] = [];
    console.log(`Added new section/strand \"${sectionName}\" to Grade ${gradeLevel}.`);
  }
}

/**
 * Deletes a section or strand from a grade level.
 * @param {string|number} gradeLevel The grade level.
 * @param {string} sectionName The name of the section to delete.
 */
export function deleteSection(gradeLevel, sectionName) {
  if (studentsByClass[gradeLevel] && studentsByClass[gradeLevel][sectionName]) {
    delete studentsByClass[gradeLevel][sectionName];
    console.log(`Deleted section \"${sectionName}\" from Grade ${gradeLevel}.`);
  }
}

/**
 * Updates the name of a section or strand.
 * @param {string|number} gradeLevel The grade level.
 * @param {string} oldName The current name of the section.
 * @param {string} newName The new name for the section.
 */
export function updateSection(gradeLevel, oldName, newName) {
  if (studentsByClass[gradeLevel] && studentsByClass[gradeLevel][oldName] && !studentsByClass[gradeLevel][newName]) {
    studentsByClass[gradeLevel][newName] = studentsByClass[gradeLevel][oldName];
    delete studentsByClass[gradeLevel][oldName];
    console.log(`Updated section name from \"${oldName}\" to \"${newName}\" in Grade ${gradeLevel}.`);
  }
}

/**
 * Adds a new student to a specific class section.
 * @param {string|number} gradeLevel The grade level.
 * @param {string} section The section name.
 * @param {string} studentName The student's full name.
 */
export function addStudentToSection(gradeLevel, section, studentName) {
  if (!studentsByClass[gradeLevel]) {
    studentsByClass[gradeLevel] = {};
  }
  if (!studentsByClass[gradeLevel][section]) {
    studentsByClass[gradeLevel][section] = [];
  }
  
  const newStudent = {
    id: getNextId(),
    name: studentName,
  };

  studentsByClass[gradeLevel][section].push(newStudent);
  console.log(`Added student ${newStudent.name} to Grade ${gradeLevel} - ${section}.`);
}


/**
 * Removes a student from a specific class.
 * @param {number} studentId - The ID of the student to remove.
 * @param {string | number} gradeLevel - The grade level of the class.
 * @param {string} section - The section of the class.
 */
export function deleteStudent(studentId, gradeLevel, section) {
    if (studentsByClass[gradeLevel]?.[section]) {
        const index = studentsByClass[gradeLevel][section].findIndex(s => s.id === studentId);
        if (index !== -1) {
            studentsByClass[gradeLevel][section].splice(index, 1);
            console.log(`Removed student with ID ${studentId} from Grade ${gradeLevel} - ${section}.`);
        }
    }
}

/**
 * Retrieves all students from a specific class.
 * @param {string | number} gradeLevel - The grade level of the class.
 * @param {string} section - The section of the class.
 * @returns {Array<Object>} A list of student objects, or an empty array if the class doesn't exist.
 */
export function getStudentsForClass(gradeLevel, section) {
    return studentsByClass[gradeLevel]?.[section] || [];
}

/**
 * Retrieves the available grade levels and the sections within them.
 * This is used to populate selection dropdowns in the UI.
 * @returns {Object} The raw studentsByClass object.
 */
export function getAvailableGradesAndSections() {
  return studentsByClass;
}
