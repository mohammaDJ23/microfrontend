import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router';
import { basePath } from '../constants';

const routes = [
  {
    path: '/',
    redirect: '/admins'
  },
  {
    path: '/admins',
    component: () => import('../components/Admins.vue'),
  },
  {
    path: '/owners',
    component: () => import('../components/Owners.vue'),
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/admins',
  },
];

const router = createRouter({
  history: window.IS_INSIDE_CONTAINER ? createMemoryHistory(basePath) : createWebHistory(basePath),
  routes,
});

export default router;
