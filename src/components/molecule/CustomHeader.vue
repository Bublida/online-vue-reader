<script lang="ts" setup>
import { IconHome, IconBook, IconDotsVertical, IconChevronUp, IconBrandGithub, IconPlus } from '@iconify-prerendered/vue-tabler';
import SearchInput from '@atoms/SearchInput.vue';
import HeaderTab from '@atoms/HeaderTab.vue';
import { useRoute, useRouter } from 'vue-router';
import { ref, type Component } from 'vue';
import DropMenu from '@atoms/DropMenu.vue';
import { useDark, useToggle } from '@vueuse/core';
import ModalComponent from '@atoms/ModalComponent.vue';
import GhostInput from '@atoms/GhostInput.vue';
import TagInput from '@atoms/TagInput.vue';
import { useUploadStore } from '@stores/upload.ts';

const route = useRoute();
const router = useRouter();

const [isSettingsOpen, toggleSettings] = useToggle(false);
const isDark = useDark();
const toggleTheme = useToggle(isDark);

const uploadStore = useUploadStore();

const isUploadOpen = ref(false)
const closeUpload = () => isUploadOpen.value = false;
const openUpload = () => isUploadOpen.value = true;

interface PageLink {
   name?: string,
   component: Component,
   title: string,
   href?: string,
   event?: () => void,
}

const handleEvent = (link: PageLink) => {
   if (link.event) {
      link.event();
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
      component: IconHome
   },
   {
      name: 'books',
      title: 'Книги',
      component: IconBook
   },
   {
      href: "https://github.com/Bublida",
      title: 'Автор (Github)',
      component: IconBrandGithub
   }
]
</script>

<template>
   <HeaderTab>
      <template #main>
         <button v-for="(link, idx) in pageLinks" :key="idx" class="base" :data-title="link.title"
            @click="handleEvent(link)" :selected="route.name === link.name" :class="{ 'outline': route.name === link.name }">
            <component :is="link.component" data-icon />
         </button>
      </template>
      <template #additional>
         <SearchInput />

         <!--? Нужно ли деление на секции -->
         <button class="base borderless" data-title="Добавить книгу" @click="openUpload">
            <IconPlus data-icon />
         </button>

         <DropMenu :is-open="isSettingsOpen" @toggle="toggleSettings()">
            <button class="base borderless" :data-title="isSettingsOpen ? undefined : 'Настройки'"
               @click="toggleSettings()">
               <IconChevronUp v-if="isSettingsOpen" data-icon />
               <IconDotsVertical v-else data-icon />
            </button>
            <template #options>
               <button class="base borderless start" @click="toggleTheme()">
                  Тема
               </button>
            </template>
         </DropMenu>
      </template>
   </HeaderTab>

   <ModalComponent modal-title="Добавление книги" :is-open="isUploadOpen" @close="closeUpload" close-button>
      <form class="form_add" @submit.prevent="uploadStore.handleAdd()">
         <!-- <div class="form-section"> -->
            <GhostInput v-model="uploadStore.data.title" label="Название книги" required />
            <GhostInput v-model="uploadStore.file" type="file" label="Файл книги" accept=".md,.epub,.fb2,.txt,.pdf" required />
            <GhostInput v-model="uploadStore.data.description" type="textarea" label="Описание книги" />
            <GhostInput label="Теги">
               <TagInput style="width: 20rem;" />
            </GhostInput>
            <GhostInput label="Обложка книги" v-model="uploadStore.cover" type="file" accept="image/*"/>
      </form>
      <template #options>
         <button class="base prime" @click="uploadStore.handleAdd()"
            :disabled="!uploadStore.possibiltyHandle">Добавить</button>
      </template>
   </ModalComponent>
</template>

<style scoped>
.form_add {
   display: flex;
   flex-direction: column;
   gap: 0.5rem;
}
</style>