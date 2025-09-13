<template>
  <section id="testimonials" class="py-16">
    <SectionHeading title="他們怎麼說" />
    <div class="grid md:grid-cols-3 gap-6">
      <figure v-for="t in testimonials" :key="t.author" class="card p-6">
        <blockquote class="text-slate-700">“{{ t.quote }}”</blockquote>
        <figcaption class="mt-4 text-sm text-slate-500">
          — {{ t.author }}, {{ t.role }}
        </figcaption>
      </figure>
    </div>
  </section>
</template>
<script setup>
import SectionHeading from "./SectionHeading.vue";
const testimonials = [
  { quote: "中午不吵了，三張就決定。", author: "Ivy", role: "設計師" },
  { quote: "打開就到店家頁，少了好幾步。", author: "Ken", role: "業務" },
  { quote: "收藏常吃，輪替得剛剛好。", author: "Momo", role: "行銷" },
];
</script>
