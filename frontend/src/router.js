import { createRouter, createWebHistory } from 'vue-router';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/students' },
    { path: '/students', name: 'students', component: () => import('./views/StudentsView.vue') },
    { path: '/courses', name: 'courses', component: () => import('./views/CoursesView.vue') },
    { path: '/enrollments', name: 'enrollments', component: () => import('./views/EnrollmentsView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/students' },
  ],
});
