<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
const store = useStore()
const articles = computed(() => store.getters.getArticles)
onMounted(() => {
  store.dispatch('fetchArticles')
})
</script>

<template>
  <v-table>
    <thead>
      <tr>
        <th class="text-left">Заголовок</th>
        <th class="text-left">Текст</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="article in articles" :key="article.id">
        <td>{{ article.title }}</td>
        <td>{{ article.text }}</td>
        <td>{{ new Date(article.createdAt).toLocaleDateString() }}</td>
        <td>
          <v-btn :to="`/article/${article.id}`"> Открыть статью </v-btn>
        </td>
      </tr>
    </tbody>
  </v-table>
</template>
<style scoped>
button {
  font-weight: bold;
}
</style>
