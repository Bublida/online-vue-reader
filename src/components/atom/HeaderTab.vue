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
   position: static;
   top: 1rem;
   height: 3rem;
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

   /* &>*+*::before {
      content: '';
      position: absolute;
      display: inline-block;
      height: 1rem;
      top: 50%;
      transform: translateX(-1500%) translateY(-50%);
      border-right: var(--border-base);
   } */
}
</style>