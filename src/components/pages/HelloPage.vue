<script lang="ts" setup>

</script>

<template>
   <h1>Hello page!</h1>
   <p>Привет, это простое приложение для чтения книг разных форматов</p>
   <router-link :to="{name: 'dashboard'}">
      <button class="base right-arrow prime">Перейти в Dashboard</button>
   </router-link>
</template>

