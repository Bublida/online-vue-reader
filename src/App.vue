<script lang="ts" setup>
import CustomHeader from '@molecules/CustomHeader.vue';


</script>

<template>
  <CustomHeader/>
  <div class="page-container">
    <router-view></router-view>
  </div>
  <CustomFooter/>
</template>

<style scoped>
.page-container{
  margin-inline: 10rem;
}
</style>
