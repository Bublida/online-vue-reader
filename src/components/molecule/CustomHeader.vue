<script lang="ts" setup>
import {
  IconHome2,
  IconBook,
  IconDotsVertical,
  IconChevronUp,
  IconBrandGithub,
  IconPlus,
  IconSun,
  IconMoon,
} from '@iconify-prerendered/vue-tabler'
import SearchInput from '@atoms/SearchInput.vue'
import HeaderTab from '@atoms/HeaderTab.vue'
import { useRoute, useRouter } from 'vue-router'
import { type Component } from 'vue'
import DropMenu from '@atoms/DropMenu.vue'
import { useDark, useToggle } from '@vueuse/core'
import ModalComponent from '@atoms/ModalComponent.vue'
import GhostInput from '@atoms/GhostInput.vue'
import TagInput from '@atoms/TagInput.vue'
import { useBookEditStore } from '@/stores/book-edit'

interface PageLink {
  name?: string
  component: Component
  title: string
  href?: string
  event?: () => void
}

const route = useRoute()
const router = useRouter()

const [isSettingsOpen, toggleSettings] = useToggle(false)
const isDark = useDark()
const toggleTheme = useToggle(isDark)

const uploadStore = useBookEditStore()

const handleEvent = (link: PageLink) => {
  if (link.event) {
    link.event()
  }
  if (link.name) {
    router.push({ name: link.name })
  } else if (link.href) {
    window.open(link.href)
  }
}

const pageLinks: PageLink[] = [
  {
    name: 'dashboard',
    title: 'Главная страница',
    component: IconHome2,
  },
  {
    name: 'books',
    title: 'Книги',
    component: IconBook,
  },
  {
    href: 'https://github.com/Bublida',
    title: 'Автор (Github)',
    component: IconBrandGithub,
  },
]
</script>

<template>
  <HeaderTab>
    <template #before>
      <h1 class="logotype" data-title="Перейти на главную">
        <router-link :to="{ name: 'dashboard' }">
          точка.
        </router-link>
      </h1>
    </template>
    <template #main>
      <button v-for="(link, idx) in pageLinks" :key="idx" class="base" :data-title="link.title"
        @click="handleEvent(link)" :selected="route.name === link.name" :class="{ outline: route.name === link.name }">
        <component :is="link.component" data-icon />
      </button>
    </template>
    <template #additional>
      <SearchInput />

      <!--? Нужно ли деление на секции -->
      <button class="base borderless" data-title="Добавить книгу" @click="uploadStore.openUpload">
        <IconPlus data-icon />
      </button>

      <DropMenu :is-open="isSettingsOpen" @toggle="toggleSettings()" align="bottom-left">
        <button class="base borderless" :data-title="isSettingsOpen ? undefined : 'Настройки'"
          @click="toggleSettings()">
          <IconChevronUp v-if="isSettingsOpen" data-icon />
          <IconDotsVertical v-else data-icon />
        </button>
        <template #options>
          <button class="base borderless start wide" @click="toggleTheme()">
            <transition name="clock" mode="out-in">
              <IconMoon v-if="isDark" class="icon" />
              <IconSun v-else class="icon" />
            </transition>
            Сменить тему
          </button>
        </template>
      </DropMenu>
    </template>
  </HeaderTab>

  <ModalComponent modal-title="Добавление книги" :is-open="uploadStore.isUploadOpen" @close="uploadStore.closeUpload"
    close-button>
    <form class="form_add" @submit.prevent="uploadStore.handleAdd()">
      <GhostInput v-model="uploadStore.data.title" label="Название книги" required />
      <GhostInput v-model="uploadStore.file" type="file" label="Файл книги" accept=".md,.epub,.fb2,.txt,.pdf"
        required />
      <GhostInput v-model="uploadStore.data.author" label="Автор" />
      <GhostInput v-model="uploadStore.data.description" type="textarea" label="Описание книги" />
      <GhostInput label="Теги">
        <TagInput style="width: 100%" />
      </GhostInput>
      <GhostInput label="Обложка книги" v-model="uploadStore.cover" type="file-url" accept="image/*" />
    </form>
    <template #options>
      <button class="base prime" @click="uploadStore.handleAdd()" :disabled="!uploadStore.possibiltyHandle">
        Добавить
      </button>
    </template>
  </ModalComponent>
</template>

<style scoped>
.form_add {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.logotype {
  margin: 0;
  position: absolute;
  left: var(--page-padding);
  user-select: none;
  cursor: pointer;
  transition: scale 0.2s ease;
  text-shadow: var(--shadow);

  a {
    all: unset;
  }

  &:hover {
    scale: 105%;
  }

  &:active {
    scale: 98%;
  }
}
</style>
