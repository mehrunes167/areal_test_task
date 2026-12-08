<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
const store = useStore()
const route = useRoute()
const article = computed(() => store.getters.getCurArticle)
onMounted(() => {
  store.dispatch('fetchArticle', route.params.id)
})
</script>

<template>
  <v-container v-if="article">
    <v-card :title="article.title" :text="article.text"></v-card>
  </v-container>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
