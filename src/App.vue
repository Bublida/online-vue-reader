<script lang="ts" setup>
import CustomHeader from '@organisms/CustomHeader.vue'
import CustomFooter from '@atoms/CustomFooter.vue'
import ConfirmModal from '@molecules/ConfirmModal.vue';
</script>

<template>
  <CustomHeader />
  <div class="page-container">
    <router-view/>
  </div>
  <CustomFooter />

  <ConfirmModal/>
</template>

<style scoped>
.page-container {
  padding-inline: var(--page-padding);
  margin-block: 1rem;
  min-height: 90vh;
}
</style>
