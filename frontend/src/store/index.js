import { createStore } from 'vuex'
import axios from 'axios'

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
    // async fetchComments ({ commit }, id) {
    //   const response = await axios.get(API_URL + 'article/${id}`/comments/')
    //   commit('SET_ARTICLES', response.data)
    // },
  },
})

export default store
