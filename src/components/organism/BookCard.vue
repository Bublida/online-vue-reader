<script lang="ts" setup>
import type { IBook } from '@/types'
import { IconArrowsMaximize, IconStarFilled } from '@iconify-prerendered/vue-tabler'
import { onClickOutside } from '@vueuse/core'
import { computed, ref } from 'vue'
import BookCardPopover from '@molecules/BookCardPopover.vue'
import HoverWrapper from '@atoms/HoverWrapper.vue'
import { useBookStore } from '@stores/books'
import BookFavMark from '../atom/BookFavMark.vue'

const props = defineProps<{
  data: IBook
}>()

const BStore = useBookStore()

const fav = computed(() => BStore.favIds.findIndex((v) => v === props.data.id) !== -1)

const coverError = ref(false)
const popRef = ref(null)
const popOpen = ref(false)
const open = () => (popOpen.value = true)
const close = () => (popOpen.value = false)
onClickOutside(popRef, () => {
  close()
})
</script>

<template>
  <div class="card-wrapper">
    <div class="book-card border border-sm" ref="card">
      <HoverWrapper class="hover-overlay" @overlay-click="open">
        <!-- Cover -->
        <img
          v-if="data.cover && !coverError"
          :src="data.cover"
          :alt="`Обложка книги '${data.title}'`"
          class="cover"
          loading="lazy"
          @error="coverError = true"
        />
        <!-- Placeholder -->
        <div v-else class="cover-placeholder">
          <h4>{{ data.title }}</h4>
          <p v-if="data.author">
            {{ data.author }}
          </p>
        </div>

        <!-- Overlay -->
        <template #overlay>
          <IconArrowsMaximize />
          <template v-if="data.cover && !coverError">
            <h4 style="margin: 0">{{ data.title }}</h4>
            <p v-if="data.author" class="book-author">
              {{ data.author }}
            </p>
          </template>
        </template>
      </HoverWrapper>
      <!-- Favicon -->
      <BookFavMark v-if="fav" @on-push-end="BStore.delFav(data.id)">
        <IconStarFilled />
      </BookFavMark>
    </div>
    <transition name="scale">
      <BookCardPopover @close="close" v-if="popOpen" :data="data" :in-fav="fav" ref="popRef" />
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
  --cover-size: 15rem;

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
  height: var(--cover-size);
  min-width: 9rem;
  /* max-width: var(--cover-size); */
  width: 100%;
  object-fit: cover;
}

.book-author,
.cover-placeholder > p {
  margin: 0;
  margin-top: 0.2rem;
  font-size: small;
}

.cover-placeholder {
  height: var(--cover-size);
  width: 10rem;
  background: var(--color-primary);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  color: var(--color-white);
  h4 {
    margin: 0;
  }
}
</style>
