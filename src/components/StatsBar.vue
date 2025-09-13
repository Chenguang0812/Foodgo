<template>
  <section class="py-10">
    <div class="grid md:grid-cols-3 gap-4">
      <div v-for="s in stats" :key="s.label" class="card p-5 text-center">
        <div class="text-3xl font-extrabold">{{ s.value }}</div>
        <div class="text-sm subtle">{{ s.label }}</div>
      </div>
    </div>
  </section>
</template>
<script setup>
const stats = [
  { value: "3 秒", label: "平均決策時間" },
  { value: "1 按", label: "直達下單或導航" },
  { value: "12,480+", label: "節省的猶豫次數" },
];
</script>
