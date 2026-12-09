<script setup>
import ArticleFormChange from './ArticleFormChange.vue'
import CommentAdd from './CommentAdd.vue'
import CommentsList from './CommentsList.vue'
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'
const store = useStore()
const route = useRoute()
const router = useRouter()
const article = computed(() => store.getters.getCurArticle)
onMounted(() => {
  store.dispatch('fetchArticle', route.params.id)
})
const isEdit = ref(false)
const deleteArticle = async () => {
  await store.dispatch('deleteArticle', route.params.id)
  router.push('/')
}
</script>

<template>
  <v-container v-if="article">
    <!-- здесь v-if нужен, тк блок не отрисуется без него, потому что запрос не успел вернуться  -->
    <v-container v-if="!isEdit">
      <v-card :title="article.title" :text="article.text"></v-card>
      <v-btn @click="isEdit = true" color="primary">Редактировать</v-btn>
      <v-btn @click="deleteArticle()" color="primary">Удалить</v-btn>
      <CommentsList />
      <CommentAdd />
    </v-container>
    <v-container v-else>
      <ArticleFormChange :article="article" @save="isEdit = false" />
      <v-btn @click="isEdit = false" color="primary">Отмена</v-btn>
    </v-container>
  </v-container>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
