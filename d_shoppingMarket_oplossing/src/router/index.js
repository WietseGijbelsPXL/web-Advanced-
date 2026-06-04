import { createRouter, createWebHistory } from 'vue-router'
import ShoppingCard from '@/views/ShoppingCard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name: 'shopping',
      component: ShoppingCard
    }
  ],
})

export default router
