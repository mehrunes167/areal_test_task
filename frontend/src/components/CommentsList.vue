<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'
const route = useRoute()
const store = useStore()
const comments = computed(() => store.getters.getComments)
onMounted(() => {
  store.dispatch('fetchComments', route.params.id)
})
</script>

<template>
  <v-container>
    <v-list-item v-for="comment in comments" :key="comment.id">
      <v-responsive class="border pa-4">{{ comment.text }}</v-responsive>
    </v-list-item>
  </v-container>
</template>
<style scoped>
button {
  font-weight: bold;
}
</style>
