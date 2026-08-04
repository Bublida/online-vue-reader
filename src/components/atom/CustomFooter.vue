<script lang="ts" setup>
</script>

<template>
   <footer>
      <div class="footer-container">
        <p class="block">
          📖 Тут всякое написано
        </p>
      </div>
   </footer>
</template>

<style scoped>
footer {
   position: relative;
   padding-block: 0.75rem;
   backdrop-filter: blur(0.35rem);
   z-index: 11;
   &::before{
      content: '';
      position: absolute;
      opacity: 20%;
      width: 100%;
      height: 100%;
      top: 0;
      z-index: -1;
      background: radial-gradient(var(--color-black) 50%, transparent 60%);
      background-size: 5px 5px;
      background-position: center;
      background-repeat: repeat;
   }
}

.footer-container {
  padding: 2rem var(--page-padding);
}
</style>
