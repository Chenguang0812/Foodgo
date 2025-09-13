<template>
  <section class="py-16">
    <SectionHeading align="center" eyebrow="里程碑" title="我們的時間表" />
    <ol class="relative border-s border-amber-200 max-w-3xl mx-auto">
      <li v-for="i in items" :key="i.time" class="ms-6 mb-8">
        <span
          class="absolute -start-3 mt-1.5 w-5 h-5 rounded-full bg-amber-100 border border-amber-300"
        ></span>
        <h4 class="font-extrabold">{{ i.time }}</h4>
        <p class="subtle">{{ i.text }}</p>
      </li>
    </ol>
  </section>
</template>
<script setup>
import SectionHeading from "./SectionHeading.vue";
const items = [
  { time: "2025/10~11", text: "完成 UI/UX 三期設計。" },
  { time: "2026/01~04", text: "雙平台 MVP 開發與內測。" },
  { time: "2026/05~06", text: "上線準備：審核、追蹤、素材、行銷排程。" },
];
</script>
