<script setup>
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
const store = useStore()
const dateFrom = ref('')
const dateTo = ref('')
const analytics = computed(() => store.getters.getAnalytics)
const search = () => {
  if (!dateFrom.value || !dateTo.value) return
  const from = new Date(dateFrom.value).getTime()
  const to = new Date(dateTo.value).getTime()
  store.dispatch('fetchAnalytics', { dateFrom: from, dateTo: to })
}
</script>

<template>
  <v-container>
    <h2>Поиск комментариев</h2>
    <v-text-field v-model="dateFrom" type="date" label="От" />
    <v-text-field v-model="dateTo" type="date" label="До" />
    <v-btn @click="search" color="primary">Найти</v-btn>
  </v-container>
  <v-container v-for="article in analytics" :key="article.id">
    <v-card :title="article.title"></v-card>
    <v-container v-for="comment in article.Comments" :key="comment.id">
      <v-card>{{ comment.text }}</v-card>
    </v-container>
  </v-container>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
