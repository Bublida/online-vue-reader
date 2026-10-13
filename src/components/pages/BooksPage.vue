<script lang="ts" setup>
import { useSearchStore } from '@stores/search-params'
import { useUploadStore } from '@stores/upload'
import BookCard from '@organisms/BookCard.vue'
import { IconPlus } from '@iconify-prerendered/vue-tabler'
import { useRoute } from 'vue-router'
import { useBookStore } from '@stores/books'
import { storeToRefs } from 'pinia'

const route = useRoute()

const search = useSearchStore()

const BStore = useBookStore()
const { books, favBooks } = storeToRefs(BStore)
</script>

<template>
  <div>
    <div class="head-container">
      <h1>{{ route.query.q ? `Поиск по '${route.query.q}'` : 'Ваши книги' }}</h1>
      <transition-group mode="out-in" name="scale">
        <div
          v-for="(tag, idx) in search.tags"
          class="tag"
          style="width: fit-content; height: fit-content"
          :key="idx"
          :data-title="`Убрать '${tag}' из выборки`"
          @click="search.removeTag(tag)"
        >
          {{ tag }}
        </div>
      </transition-group>
    </div>
    <!-- Fav books -->
    <div class="book-container block-dot" style="min-height: 15rem">
      <transition-group name="fade">
        <BookCard v-for="(book, index) in favBooks" :key="index" :data="book" />
      </transition-group>
    </div>
    <!-- All books -->
    <div class="book-container">
      <transition-group name="fade">
        <BookCard v-for="(book, index) in books" :key="index" :data="book" />
      </transition-group>
      <button
        @click="useUploadStore().openUpload"
        class="base borderless"
        style="width: 4rem"
        data-title="Добавить книгу"
      >
        <IconPlus data-icon="md" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.book-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}

/* .book-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.5rem;
  margin-bottom: 2.5rem;
} */

.head-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem;
  align-items: center;
  h1 {
    margin-right: 0.5rem;
  }
}
</style>
