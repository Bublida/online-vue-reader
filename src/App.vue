<script lang="ts" setup>
import CustomHeader from '@molecules/CustomHeader.vue'
import CustomFooter from '@atoms/CustomFooter.vue'
</script>

<template>
  <CustomHeader />
  <div class="page-container">
    <router-view/>
    <!-- <router-view v-slot="{ Component, route }">
      <transition name="scale">
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view> -->
  </div>
  <CustomFooter />
</template>

<style scoped>
.page-container {
  padding-inline: var(--page-padding);
  margin-block: 1rem;
  min-height: 90vh;
}
</style>
