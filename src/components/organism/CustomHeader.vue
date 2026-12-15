<script lang="ts" setup>
import {
  IconBook,
  IconDotsVertical,
  IconChevronUp,
  IconBrandGithub,
  IconPlus,
  IconSun,
  IconMoon,
  IconScribble,
  // IconUser,
} from '@iconify-prerendered/vue-tabler'
import SearchInput from '@atoms/SearchInput.vue'
import HeaderTab from '@atoms/HeaderTab.vue'
import { useRoute, useRouter } from 'vue-router'
import { type Component } from 'vue'
import DropMenu from '@atoms/DropMenu.vue'
import { useDark, useToggle } from '@vueuse/core'
import { useUploadStore } from '@stores/upload.ts'
import { confirm } from '@stores/confirm'
import NewBookModal from '@molecules/NewBookModal.vue'
import { storeToRefs } from 'pinia'
import { useBookStore } from '@/stores/books'

interface PageLink {
  name?: string
  component: Component
  title: string
  href?: string
  event?: () => void
}

const route = useRoute()
const router = useRouter()

//? Пока муляж
const { tips } = storeToRefs(useBookStore());

const [isSettingsOpen, toggleSettings] = useToggle(false)
const isDark = useDark()
const toggleTheme = useToggle(isDark)

const uploadStore = useUploadStore()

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

const handleTheme = async () => {
  if (isDark.value) {
    if (await confirm({ text: 'Вы действительно хотите сменить тему?' })) {
      toggleTheme()
    }
  } else {
    toggleTheme()
  }
}

const pageLinks: PageLink[] = [
  {
    name: 'hellopage',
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
      <h1 class="logotype" :class="{ 'dark-logotype': !isDark }">
        <router-link :to="{ name: 'hellopage' }"> точка. </router-link>
      </h1>
    </template>
    <template #main>
      <button
        v-for="(link, idx) in pageLinks"
        :key="idx"
        class="base"
        v-tooltip="link.title"
        @click="handleEvent(link)"
        :selected="route.name === link.name"
        :class="{ outline: route.name === link.name }"
      >
        <component :is="link.component" data-icon />
      </button>
    </template>
    <template #additional>
      <SearchInput />

      <!--? Нужно ли деление на секции -->
      <button class="base borderless" v-tooltip="'Добавить книгу'" @click="uploadStore.openUpload">
        <IconPlus data-icon />
      </button>

      <button class="base" :class="{outline: $route.name === 'tips', borderless: $route.name !== 'tips'}" @click="$router.push({name: 'tips'})" v-tooltip="'Заметки'" :disabled="tips.length < 1">
        <IconScribble data-icon />
      </button>

      <DropMenu :is-open="isSettingsOpen" @toggle="toggleSettings()" align="bottom-left">
        <button
          class="base borderless"
          :class="{ active: isSettingsOpen }"
          v-tooltip="isSettingsOpen ? undefined : 'Настройки'"
          @click="toggleSettings()"
        >
          <IconChevronUp v-if="isSettingsOpen" data-icon />
          <IconDotsVertical v-else data-icon />
        </button>
        <template #options>
          <button class="base borderless start wide" @click="handleTheme()">
            <transition name="clock" mode="out-in">
              <IconMoon v-if="isDark" class="icon" />
              <IconSun v-else class="icon" />
            </transition>
            Сменить тему
          </button>

          <!--!!! DEV  -->
          <button class="base borderless wide" @click="$router.push({ name: 'components' })">
            DEV Компоненты
          </button>
        </template>
      </DropMenu>
    </template>
    <template #after>

      <!-- <button class="base" v-tooltip="'Войти в аккаунт'">
        <IconUser data-icon/>
      </button> -->

      <div class="lastbook"></div>
    </template>
  </HeaderTab>

  <NewBookModal />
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
  transition:
    scale 0.2s ease,
    opacity 0.2s ease;
  text-shadow: var(--shadow);
  a {
    all: unset;
  }
  &:hover {
    opacity: 0.5;
  }
  &:active {
    scale: 95%;
    opacity: 0.75;
  }
}

.dark-logotype {
  font-family: 'GreatVibes', 'Times New Roman', Times, serif;
  font-size: 2.5em;
}

.lastbook {
  position: absolute;
  right: var(--page-padding);
  display: flex;
  gap: 0.5rem;
}
</style>
