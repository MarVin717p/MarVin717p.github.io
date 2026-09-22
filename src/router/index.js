import { createRouter, createWebHistory } from 'vue-router'
// 1. Importas el componente usando la ruta relativa desde router/index.js
import PortfolioLayout from '../views/portfolio/PortfolioLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // 2. Añades el objeto de la ruta al arreglo
    {
      path: '/', // Puedes cambiar esto a '/portfolio' si no es tu página principal
      name: 'portfolio',
      component: PortfolioLayout
    }
  ],
})

export default router