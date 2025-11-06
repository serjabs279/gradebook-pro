# Gradebook Pro Blueprint

## 1. Overview

Gradebook Pro is a web-based application designed for teachers and school administrators to manage student grades and class rosters efficiently. It provides a streamlined interface for grade entry, component weight management, and student enrollment, tailored for both Junior High School (JHS) and Senior High School (SHS) levels.

## 2. Implemented Features & Design

This section documents all the features, design choices, and architectural patterns that have been implemented in the application.

### 2.1. Core Architecture

*   **Framework:** Vue.js 3 with the Composition API (`<script setup>`).
*   **Build Tool:** Vite.
*   **Language:** TypeScript.
*   **Data Management:** A reactive, centralized data store (`/src/data/`) is used to simulate a backend, with mock data for credentials and student information.
*   **Routing:** Vue Router is used for navigating between different views of the application.

### 2.2. Visual Design & UI/UX

*   **Aesthetics:** The application uses a modern, clean, and professional design language with a consistent color scheme, clear typography, and a well-organized layout.
*   **Interactivity:** Features include responsive buttons, modals for focused tasks, and intuitive navigation controls.
*   **Iconography:** Standard text buttons have been replaced with more intuitive, elegant icon-based buttons that feature subtle hover effects. All icons, including the pencil icon for editing, are now clean, visible, and optimized for clarity.

### 2.3. Feature Breakdown

#### Login & Authentication

*   **Credential-Based Login:** The login functionality uses a predefined set of credentials stored in `src/data/credentials.js`. The login modal accepts a username and role, validating them against the mock credential database.
*   **Role-Based Access:** The `LandingPage.vue` now correctly triggers the `LoginModal.vue` when a user selects either the "Admin" or "Teacher" role. The selected role is passed to the modal to ensure a seamless login experience.

#### Admin-Facing Features

*   **Admin Dashboard (`/src/views/AdminDashboard.vue`):** Navigation to JHS and SHS class management.
*   **Class Management (`/src/views/SHS_SectionView.vue`, `/src/views/JHS_SectionView.vue`):** The interface now includes a modal to add new sections or strands directly from the view, improving workflow efficiency for both JHS and SHS.
*   **Section/Strand Management:** Administrators can now **edit** and **delete** sections or strands directly from the section view pages (`JHS_SectionView.vue` and `SHS_SectionView.vue`). This includes confirmation modals to prevent accidental deletion and a dedicated modal for editing names.
*   **Roster Management (`/src/views/Admin_RosterView.vue`):** Simplified and improved student roster management. The student creation form now only requires a name. The roster view is cleaner, displaying only the student's name and action buttons. A bug preventing newly added students from appearing has been fixed by ensuring a unique ID is always generated. Full CRUD capabilities remain, including adding, uploading via CSV, and deleting students.

#### Teacher-Facing Features

*   **Teacher Dashboard (`/src/views/TeacherDashboard.vue`):** Main navigation hub.
*   **Class & Subject Views (`/src/views/JhsSubjects.vue`, etc.):** Navigation to specific grading sheets.
*   **Grading Sheet (`/src/views/ClassRoster.vue`):** The primary interface for grade management.
    *   **Quarterly Navigation & Weight Management.**
    *   **Score Management:** Full CRUD on graded activities within the `AddScoreModal.vue`. The delete functionality for single activities for the entire class is fixed and uses a custom confirmation modal. The button to open the modal has been updated to a more visually appealing icon button.
    *   **Automated Grade Calculation, Finalization, and Printing.**

## 3. Current Task

**Task: Re-enable and Fix Login Process**

**Objective:** The login functionality was not being triggered from the main landing page. The goal was to fix this by correctly linking the role selection cards to the login modal.

**Changes Implemented:**
*   **Updated Landing Page (`LandingPage.vue`):** Modified the `v-on:click` handlers on the "Admin" and "Teacher" role cards. Instead of navigating directly to the dashboards, they now call a method (`openLoginModal`) that opens the `LoginModal.vue` component and passes the selected role as a prop.
*   **Updated Login Modal (`LoginModal.vue`):** Added a new prop `initialRole` to accept the role selected on the landing page. The `onMounted` lifecycle hook is now used to set the initial value of the role dropdown based on this prop, ensuring the user's choice is pre-filled.
*   **State Management:** Introduced a reactive variable `isLoginModalOpen` in `LandingPage.vue` to control the visibility of the login modal.
