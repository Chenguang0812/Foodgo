<template>
  <section id="faq" class="py-12 md:py-16 scroll-mt-32">
    <SectionHeading title="常見問題" />
    <div class="space-y-3 max-w-3xl mx-auto">
      <details v-for="q in faqs" :key="q.q" class="card p-4 md:p-5">
        <summary class="cursor-pointer font-semibold text-base md:text-lg">
          {{ q.q }}
        </summary>
        <p class="mt-2 text-sm md:text-base subtle">{{ q.a }}</p>
      </details>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from "./SectionHeading.vue";
const faqs = [
  { q: "什麼時候上線？", a: "規劃 2026 年上半年釋出首版，先邀請候補名單內測。" },
  { q: "支援哪些平台？", a: "iOS 與 Android 皆支援。" },
  { q: "會不會很占流量？", a: "介面輕量，僅在需要時載入資料。" },
];
</script>
