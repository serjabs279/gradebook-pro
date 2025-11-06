import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '../views/LandingPage.vue';
import AdminDashboard from '../views/AdminDashboard.vue';
import TeacherDashboard from '../views/TeacherDashboard.vue';
import JhsSubjects from '../components/JHS-Subjects.vue';
import ShsSubjects from '../components/SHS-Subjects.vue';
import JhsClassManagement from '../views/JHS_ClassManagement.vue';
import JHS_SectionView from '../views/JHS_SectionView.vue';
import ShsClassManagement from '../views/SHS_ClassManagement.vue';
import SHS_SectionView from '../views/SHS_SectionView.vue';
import ClassRoster from '../views/ClassRoster.vue';
import AdminRosterView from '../views/Admin_RosterView.vue';

const routes = [
  {
    path: '/',
    name: 'LandingPage',
    component: LandingPage,
  },
  // --- Admin Routes ---
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
  },
  {
    path: '/admin/jhs',
    name: 'AdminJhsManagement',
    component: JhsClassManagement, 
  },
  {
    path: '/admin/jhs/:gradeLevel',
    name: 'JHS_SectionView',
    component: JHS_SectionView,
    props: true,
  },
  {
    path: '/admin/shs',
    name: 'AdminShsManagement',
    component: ShsClassManagement,
  },
  {
    path: '/admin/shs/:gradeLevel',
    name: 'SHS_SectionView',
    component: SHS_SectionView,
    props: true,
  },
  {
    path: '/admin/roster/:gradeLevel/:section',
    name: 'AdminRosterView',
    component: AdminRosterView,
    props: true,
  },
  // --- Teacher Routes ---
  {
    path: '/teacher',
    name: 'TeacherDashboard',
    component: TeacherDashboard,
  },
  {
    path: '/teacher/jhs',
    name: 'JhsSubjects',
    component: JhsSubjects,
  },
  {
    path: '/teacher/shs',
    name: 'ShsSubjects',
    component: ShsSubjects,
  },
  {
    path: '/teacher/jhs/class-management/:subjectCode',
    name: 'JhsClassManagement',
    component: JhsClassManagement,
    props: true,
  },
  {
    path: '/teacher/shs/class-management/:subjectCode',
    name: 'ShsClassManagement',
    component: ShsClassManagement,
    props: true,
  },
  {
    path: '/teacher/jhs/roster/:subjectCode/:gradeLevel/:section',
    name: 'ClassRoster',
    component: ClassRoster,
    props: true,
  },
  {
    path: '/teacher/shs/roster/:subjectCode/:gradeLevel/:section',
    name: 'ShsClassRoster',
    component: ClassRoster, 
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  console.log(`[Debug] Router: Navigating from '${from.path}' to '${to.path}'`);
  next();
});

export default router;
