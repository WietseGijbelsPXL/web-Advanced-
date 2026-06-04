import Evenementen from '@/views/Evenementen.vue'
import HomeView from '@/views/HomeView.vue'
import VakkenView from '@/views/VakkenView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/vakken',
      name: 'vakken',
      component: VakkenView
    },
    {
      path: '/evenementen',
      name: 'evenementen',
      component: Evenementen
    }
  ],
})

export default router
