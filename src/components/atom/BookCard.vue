<script lang="ts" setup>
import type { IBook } from '@/types'
import { IconArrowsMaximize } from '@iconify-prerendered/vue-tabler'
import { onClickOutside } from '@vueuse/core'
import { ref, useTemplateRef } from 'vue'
import BookCardPopover from './BookCardPopover.vue'

defineProps<{
  data: IBook
}>()

const popRef = useTemplateRef('popover')
const popOpen = ref(false)
const open = () => (popOpen.value = true)
const close = () => (popOpen.value = false)
onClickOutside(popRef, () => {
  close()
})
</script>

<template>
  <div class="card-wrapper">
    <div class="book-card border border-sm" ref="card" @click="open">
      <img
        v-if="data.cover"
        :src="data.cover"
        :alt="`Обложка книги '${data.title}'`"
        class="cover"
        loading="lazy"
      />
      <div class="title-overlay">
        <div class="title-wrapper">
          <IconArrowsMaximize />
          <h4 style="margin: 0;">{{ data.title }}</h4>
          <p v-if="data.author" class="book-author">
            {{ data.author }}
          </p>
        </div>
      </div>
    </div>
    <transition name="scale">
      <BookCardPopover @close="close" v-if="popOpen" :data="data" ref="popover" />
    </transition>
  </div>
</template>

<style scoped>
.card-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.book-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: fit-content;
  cursor: pointer;
  &:hover .title-overlay {
    opacity: 100%;
  }
}

.cover {
  height: 15rem;
  width: 100%;
  object-fit: contain;
}

.title-overlay {
  opacity: 0;
  position: absolute;
  bottom: 0;
  width: 100%;
  padding-top: 8rem;
  background: linear-gradient(
    to top,
    color-mix(var(--color-const-black) 75%, transparent),
    transparent
  );
  transition: opacity 0.2s ease;
}

.title-wrapper {
  padding-bottom: 1rem;
  padding-inline: 0.6rem;
  * {
    color: var(--color-const-white);
  }
}

.book-author {
  margin: 0;
  margin-top: 0.2rem;
  font-size: small;
}
</style>
