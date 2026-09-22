import { createRouter, createWebHashHistory } from 'vue-router'
import PortfolioLayout from '../views/portfolio/PortfolioLayout.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'portfolio',
      component: PortfolioLayout
    }
  ],
})

export default router