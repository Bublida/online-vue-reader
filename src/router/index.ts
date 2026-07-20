import { createRouter, createWebHistory } from 'vue-router'
import HelloPage from '@pages/HelloPage.vue';
import ComponentsPage from '@pages/ComponentsPage.vue';
import DashboardPage from '@pages/DashboardPage.vue';
import ReadPage from '@pages/ReadPage.vue';
import BooksPage from '@pages/BooksPage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardPage
    },
    {
      path: '/books',
      name: 'books',
      component: BooksPage
    },
    {
      path: '/read/:book',
      name: 'read',
      component: ReadPage
    },
    {
      path: '/',
      name: 'hellopage',
      component: HelloPage
    },
    {
      path: '/view',
      name: 'components',
      component: ComponentsPage
    }
  ],
})

export default router
