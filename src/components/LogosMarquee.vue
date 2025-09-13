<template>
  <section class="py-10 overflow-hidden">
    <div class="flex gap-12 whitespace-nowrap animate-marquee">
      <div v-for="i in 12" :key="i" class="h-10 w-28 bg-amber-100 rounded-lg"></div>
    </div>
  </section>
</template>
