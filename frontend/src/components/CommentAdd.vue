<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
const route = useRoute()
const store = useStore()
const text = ref('')
const createComment = async () => {
  await store.dispatch('createComment', {
    articleId: route.params.id,
    text: text.value,
  })
}
</script>

<template>
  <v-btn @click="createComment" color="primary">Написать коммент</v-btn>
  <v-textarea v-model="text"></v-textarea>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
