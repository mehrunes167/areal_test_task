import { createRouter, createWebHistory } from 'vue-router'
import ArticlesList from '../components/ArticlesList.vue'
import ArticleFormChange from '../components/ArticleFormChange.vue'
import Analytics from '../components/Analytics.vue'
import ArticleCheck from '../components/ArticleCheck.vue'
import CommentsList from '@/components/CommentsList.vue'

const routes = [
  { path: '/', component: ArticlesList },
  { path: '/article/create/', component: ArticleFormChange },
  { path: '/analytics/', component: Analytics },
  { path: '/article/:id', component: ArticleCheck },
  { path: '/article/:id/comments', component: CommentsList },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
