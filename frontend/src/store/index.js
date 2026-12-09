import { createStore } from 'vuex'
import axios from 'axios'
import { da } from 'vuetify/locale'

const API_URL = 'http://localhost:3000/'

const store = createStore({
  state: {
    // какие данные могут просматривать/изменять пользователи
    articles: [],
    comments: [],
    curArticle: null,
    analytics: [],
  },
  getters: {
    // получение данных из state
    getArticles: (state) => state.articles,
    getComments: (state) => state.comments,
    getCurArticle: (state) => state.curArticle,
    getAnalytics: (state) => state.analytics,
  },
  mutations: {
    // изменяет данные в state
    SET_ARTICLES(state, articles) {
      state.articles = articles
    },
    SET_COMMENTS(state, comments) {
      state.comments = comments
    },
    SET_CUR_ARTICLE(state, article) {
      state.curArticle = article
    },
    SET_ANALYTICS(state, data) {
      state.analytics = data
    },
  },
  actions: {
    async fetchArticles({ commit }) {
      const response = await axios.get(API_URL + 'articles/')
      commit('SET_ARTICLES', response.data)
    },
    async fetchArticle({ commit }, id) {
      const response = await axios.get(API_URL + `article/${id}`)
      commit('SET_CUR_ARTICLE', response.data)
    },
    async createArticle({ dispatch }, articleData) {
      await axios.post(API_URL + 'article/', articleData)
      await dispatch('fetchArticles')
    },
    async updateArticle({ dispatch }, { id, title, text }) {
      await axios.patch(API_URL + `article/${id}`, { title, text })
      await dispatch('fetchArticle', id)
    },
    async deleteArticle({ dispatch }, id) {
      await axios.delete(API_URL + `article/${id}`)
      await dispatch('fetchArticles', id)
    },
    async fetchComments({ commit }, id) {
      const response = await axios.get(API_URL + `article/${id}/comments`)
      commit('SET_COMMENTS', response.data)
    },
    async createComment({ dispatch }, { id, text }) {
      await axios.post(API_URL + `article/${id}/comment/`, { text })
      await dispatch('fetchComments', id)
    },
    async updateComment({ dispatch }, { id, commentId, text }) {
      await axios.patch(API_URL + `article/${id}/comment/${commentId}`, { text })
      await dispatch('fetchComments', id)
    },
    async deleteComment({ dispatch }, { id, commentId }) {
      await axios.delete(API_URL + `article/${id}/comment/${commentId}`)
      await dispatch('fetchComments', id)
    },
    async fetchAnalytics({ commit }, { dateFrom, dateTo }) {
      const response = await axios.get(API_URL + `analytic/comments/`, {
        params: { dateFrom, dateTo },
      })
      commit('SET_ANALYTICS', response.data)
    },
  },
})

export default store
