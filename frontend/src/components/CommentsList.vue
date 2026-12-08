<script setup>
import CommentItem from './CommentItem.vue'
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
    <CommentItem v-for="comment in comments" :key="comment.id" :comment="comment" />
  </v-container>
</template>
<style scoped>
button {
  font-weight: bold;
}
</style>
