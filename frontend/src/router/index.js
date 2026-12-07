import { createRouter, createWebHistory } from 'vue-router'
import ArticlesList from '../components/ArticlesList.vue'
import ArticleFormChange from '../components/ArticleFormChange.vue'
import Analytics from '../components/Analytics.vue'
import ArticleCheck from '../components/ArticleCheck.vue'

const routes = [
  { path: '/', component: ArticlesList },
  { path: '/article/create/', component: ArticleFormChange },
  { path: '/analytics/', component: Analytics },
  { path: '/article/:id', component: ArticleCheck },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
