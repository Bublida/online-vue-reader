<script lang="ts" setup>
import type { IBook } from '@/types';

defineProps<{
   data: IBook
}>()
</script>

<template>
   <div class="book-card border">
      <img v-if="data.cover" :src="data.cover" :alt="`Обложка книги '${data.title}'`" class="cover" />
      <div class="title-wrapper">
         <h4 class="book-title">{{ data.title }}</h4>
      </div>
   </div>
</template>

<style scoped>
.book-card {
   position: relative;
   overflow: hidden;
   display: flex;
   flex-direction: column;
   width: fit-content;
   &:hover .title-wrapper{
      opacity: 100%;
   }
}

.cover {
   height: 15rem;
   width: 100%;
   object-fit: contain;
}

.title-wrapper {
   opacity: 0;
   position: absolute;
   bottom: 0;
   padding-bottom: 1rem;
   padding-inline: 0.6rem;
   width: 100%;
   padding-top: 5rem;
   background: linear-gradient(to top, color-mix(var(--color-const-black) 70%, transparent), transparent);
   transition: opacity 0.2s ease;
}

.book-title {
   margin: 0;
   color: var(--color-const-white);
}

</style>