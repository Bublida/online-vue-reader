<script lang="ts" setup>
import { IconSearch, IconX } from '@iconify-prerendered/vue-tabler';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const prompt = ref('');

const clear = () => prompt.value = '';

const router = useRouter();

const search = () => {
   if (prompt.value.length > 0) {
      router.push({
         name: 'books',
         query: { q: prompt.value }
      })
      clear()
   }
}
</script>

<template>
   <div class="tab-container">
      <form class="search-container" @submit.prevent="search" id="search-tab">
         <input type="text" class="base search-input border border-sm" placeholder="Поиск по книгам" v-model="prompt">
         <button v-if="prompt.length > 0" type="reset" class="base borderless paddingless clear-btn" style="padding: 0.3rem;"  @click="clear"
            data-title="Очистить ввод">
            <IconX data-icon />
         </button>
      </form>
      <button class="base borderless" type="submit" form="search-tab">
         <IconSearch data-icon />
      </button>
   </div>
</template>

<style scoped>
.tab-container {
   display: flex;
   align-items: center;
}

.search-container {
   position: relative;
   margin-right: 0.25rem;
}

.search-input {
   position: relative;
   width: 20vw;
   box-shadow: none;
   border: var(--border-base);
}

.clear-btn {
   position: absolute;
   top: 50%;
   right: 0.25rem;
   transform: translateY(-50%);
}
</style>
