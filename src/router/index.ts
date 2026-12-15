import { createRouter, createWebHistory } from 'vue-router'
import ComponentsPage from '@pages/ComponentsPage.vue';
import ReadPage from '@pages/ReadPage.vue';
import BooksPage from '@pages/BooksPage.vue';
import TipsPage from '@pages/TipsPage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'hellopage',
      component: BooksPage
    },
    {
      path: '/tips',
      name: 'tips',
      component: TipsPage
    },
    {
      path: '/read/:book',
      name: 'read',
      component: ReadPage
    },
    {
      path: '/view',
      name: 'components',
      component: ComponentsPage
    }
  ],
})

export default router
