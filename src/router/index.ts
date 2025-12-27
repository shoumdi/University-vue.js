import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import StudentView from '../views/StudentView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'loginView',
      component: LoginView,
    },
    {
      path: '/student',
      name: 'studentView',
      component: StudentView,
    },
    {
      path: '/admin',
      name: 'adminView',
      component: () => import('../views/AdminView.vue'),
    },
    {
      path: '/teacher',
      name: 'teacherView',
      component: () => import('../views/TeacherView.vue'),
    }
  ],
})

export default router
