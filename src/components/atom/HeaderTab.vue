<template>
   <header>
      <nav class="main-block">
         <slot name="main" />
      </nav>
      <div class="additional-container border shadow">
         <nav class="additional-block">
            <slot name="additional"></slot>
         </nav>
      </div>
   </header>
</template>

<style scoped>
header {
   position: sticky;
   top: 0;
   padding-block: 0.75rem;
   height: 3rem;
   backdrop-filter: blur(0.15rem);
   z-index: 11;
   &::after{
      content: '';
      position: absolute;
      background-color: var(--color-black);
      opacity: 15%;
      width: 100%;
      height: 100%;
      top: 0;
      z-index: -1;
   }
}

header,
.main-block {
   display: flex;
   gap: 0.5rem;
   justify-content: center;
}

.additional-block {
   display: flex;
   gap: 0.2rem;
   position: relative;
   justify-items: center;
   align-items: center;
   height: 100%;
   padding-inline: 0.5rem;
}
</style>