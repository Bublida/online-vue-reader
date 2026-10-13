<script lang="ts" setup>
import type { IBook } from '@/types'
import {
  IconDots,
  IconEdit,
  IconX,
  IconChevronUp,
  IconTrash,
  IconRestore,
  IconStar,
  IconStarFilled,
  IconBook,
  IconArrowsMaximize,
  IconDownload,
} from '@iconify-prerendered/vue-tabler'
import ModalComponent from '@atoms/ModalComponent.vue'
import { ref } from 'vue'
import DropMenu from '@atoms/DropMenu.vue'
import { useToggle } from '@vueuse/core'
import onEscapeKey from '@core/composables/onEscapeKey'
import { useSearchStore } from '@stores/search-params'
import { confirm } from '@stores/confirm'
import HoverWrapper from '@atoms/HoverWrapper.vue'
import { download } from '@core/utils'
import { useBookStore } from '@stores/books'

const props = defineProps<{
  data: IBook,
  inFav: boolean
}>()
const emits = defineEmits(['close'])

const overlayStyles = {
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'center',
  alignItems: 'center',
}

//? Отрефакторить в стор
const editOpen = ref(false)
const closeEdit = () => (editOpen.value = false)
const openEdit = () => (editOpen.value = true)

const BStore = useBookStore()

const handleFav = async () => {
  if (props.inFav) {
    await BStore.delFav(props.data.id)
  } else {
    await BStore.addFav(props.data.id)
  }
}

const [optionsOpen, optionsToggle] = useToggle(false)

const search = useSearchStore()

const confirmDelete = async () => {
  const ok = await confirm({
    text: 'Вы действительно хотите удалить книгу?',
    actions: { ok: 'Удалить' },
  })

  console.log(ok)
}

const confirmRestoreProgress = async () => {
  const ok = await confirm({
    text: 'Вы действительно хотите сбросить прогресс чтения?',
  })

  console.log(ok)
}

onEscapeKey(() => emits('close'))
</script>

<template>
  <div class="card-popover block">
    <HoverWrapper
      v-if="data.cover"
      style="border-radius: var(--border-rad)"
      :overlay-style="overlayStyles"
    >
      <img
        :src="data.cover"
        :alt="`Обложка книги '${data.title}'`"
        class="pop-cover border"
        loading="lazy"
      />
      <template #overlay>
        <button class="base">
          <IconArrowsMaximize data-icon="x-sm" />
        </button>
        <button class="base" @click="download(data.cover)">
          <IconDownload data-icon="x-sm" />
        </button>
      </template>
    </HoverWrapper>
    <div class="pop-title_container">
      <h3 class="pop-title">{{ data.title }}</h3>
      <p v-if="data.author" class="author">{{ data.author }}</p>
    </div>
    <nav class="btn-menu">
      <button @click="$emit('close')" class="base borderless" data-title="Закрыть">
        <IconX data-icon="sm" />
      </button>
      <button @click="openEdit" class="base borderless" data-title="Редактировать">
        <IconEdit data-icon="sm" />
      </button>
      <DropMenu :is-open="optionsOpen" @toggle="optionsToggle()" align="bottom-left">
        <button
          class="base borderless"
          :class="{ active: optionsOpen }"
          :data-title="optionsOpen ? undefined : 'Опции'"
          @click="optionsToggle()"
        >
          <IconChevronUp v-if="optionsOpen" data-icon />
          <IconDots v-else data-icon />
        </button>
        <template #options>
          <button class="base borderless wide start" @click="confirmRestoreProgress">
            <IconRestore class="icon" />
            Сбросить прогресс
          </button>
          <button class="base danger borderless wide start" @click="confirmDelete">
            <IconTrash class="icon" />
            Удалить
          </button>
        </template>
      </DropMenu>
      <button
        class="base borderless"
        :data-title="inFav ? 'Убрать из избранного' : 'Добавить в избранное'"
        @click="handleFav"
      >
        <transition name="clock" mode="out-in">
          <IconStarFilled v-if="inFav" data-icon />
          <IconStar v-else data-icon />
        </transition>
      </button>
    </nav>

    <div class="info">
      <div class="description">
        {{ data.description
        }}<span v-if="!data.description" style="color: var(--color-black-smooth)"
          >Описание отсутствует</span
        >
      </div>
      <div class="tags-container">
        <div
          v-for="(tag, idx) in data.tags"
          class="tag"
          style="width: fit-content"
          :key="idx"
          :data-title="`Поиск по '${tag}'`"
          @click="search.addTag(tag)"
        >
          {{ tag }}
        </div>
      </div>
    </div>

    <button class="base prime" style="writing-mode: vertical-rl" data-title="Читать">
      <IconBook class="icon" />
      Читать
    </button>
    <!--! -->
    <ModalComponent
      :is-open="editOpen"
      modal-title="Редактирование книги"
      @close="closeEdit"
      close-button
    >
      <form class="form_add" @submit.prevent="">
        <p>Тут форма редактирования книги</p>
        <!-- <GhostInput label="Название книги" required />
        <GhostInput type="file" label="Файл книги" accept=".md,.epub,.fb2,.txt,.pdf" required />
        <GhostInput type="textarea" label="Описание книги" />
        <GhostInput label="Теги">
          <TagInput style="width: 20rem" />
        </GhostInput>
        <GhostInput label="Обложка книги" type="file" accept="image/*" /> -->
      </form>
      <template #options>
        <button class="base prime" :disabled="false">Добавить</button>
      </template>
    </ModalComponent>
  </div>
</template>

<style scoped>
.card-popover {
  z-index: 100;
  position: absolute;
  min-width: 25rem;
  min-height: 115%;
  display: grid;
  gap: 1rem;
  grid-template-columns: auto 1fr auto;
  grid-template-rows: auto 1fr;
}

.pop-cover {
  height: 10rem;
}

.pop-title_container {
  padding-top: 0.5rem;
  width: 100%;

  .pop-title {
    margin: 0;
  }

  .author {
    margin-top: 0.5rem;
    color: var(--color-black-smooth);
  }

  &:first-child {
    grid-column: span 2;
  }
}

.btn-menu {
  display: flex;
  flex-direction: column;
}

.info {
  display: flex;
  gap: 1rem;
  flex-direction: column;
  grid-column: span 2;

  .description {
    height: 100%;
    font-size: smaller;
  }

  .tags-container {
    display: flex;
    gap: 0.2rem;
    flex-wrap: wrap;
  }
}
</style>
