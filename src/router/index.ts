import Home from '@/views/Home.vue'
import LearnMore from '@/views/LearnMore.vue'
import Programm from '@/views/Programm.vue'
import Register from '@/views/Register.vue'
import Story from '@/views/Story.vue'

import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path : '/learn-more',
      name: 'learnmore',
      component: LearnMore
    },
    {
      path: '/programm',
      name: 'programm',
      component: Programm
    },
    { 
      path: '/historic',
      name: 'historic',
      component: Story
    },
    { 
      path: '/register',
      name: 'register',
      component: Register
    }
  ],
  // 👇 Ici on ajoute le comportement du scroll
  scrollBehavior(to, from, savedPosition) {
    // Si l'URL contient un hash (#learn-more, #contact, etc.)
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth', // 👈 scroll fluide
      }
    }

    // Par défaut, on revient en haut de la page
    return { top: 0 }
  },
})

export default router
