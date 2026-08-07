<script lang="ts" setup>
import { useSearchStore } from '@stores/search-params';
import { useUploadStore } from '@stores/upload';
import BookCard from '@atoms/BookCard.vue';
import { IconPlus } from '@iconify-prerendered/vue-tabler';
import { useRoute } from 'vue-router';
import { books } from '@/books';



const route = useRoute()

const search = useSearchStore();

</script>

<template>
   <div>
      <div class="head-container">
        <h1>{{ route.query.q ? `Поиск по '${route.query.q}'` : 'Ваши книги' }}</h1>
        <transition-group mode="out-in" name="scale">
          <div
            v-for="(tag, idx) in search.tags"
            class="tag"
            style="width: fit-content; height: fit-content;"
            :key="idx"
            :data-title="`Убрать '${tag}' из выборки`"
            @click="search.removeTag(tag)"
          >
            {{ tag }}
          </div>
        </transition-group>
      </div>
      <div class="book-container">
        <transition-group name="fade">
          <BookCard v-for="(book, index) in books" :key="index" :data="book" />
        </transition-group>
        <button @click="useUploadStore().openUpload" class="base borderless" style="width: 4rem;" data-title="Добавить книгу">
              <IconPlus data-icon="md"/>
        </button>
      </div>
   </div>
</template>

<style scoped>
.book-container {
   display: flex;
   flex-wrap: wrap;
   gap: 0.5rem;
}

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
