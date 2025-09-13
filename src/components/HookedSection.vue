<template>
  <section id="hooked" class="py-12 md:py-16 scroll-mt-32">
    <SectionHeading title="為什麼容易上手？" subtitle="從觸發到回訪，形成輕量習慣" />
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      <article v-for="h in hooks" :key="h.t" class="card p-4 md:p-6">
        <h3 class="font-extrabold text-base md:text-lg">{{ h.t }}</h3>
        <p class="mt-1 md:mt-2 text-sm md:text-base subtle">{{ h.d }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from "./SectionHeading.vue";
const hooks = [
  { t: "觸發", d: "午晚餐前的提醒與情境卡，降低打開門檻。" },
  { t: "動作", d: "滑動即決策，單手完成。" },
  { t: "變化回饋", d: "每天更新靈感與組合，保持新鮮感。" },
  { t: "投入", d: "收藏與偏好讓下次更快。" },
];
</script>
