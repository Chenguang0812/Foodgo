<template>
  <section class="pt-6 sm:pt-24 pb-6">
    <div class="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
      <div class="animate-fadeUp" style="animation-delay: 0.05s">
        <h2 class="headline leading-tight">不知道要吃什麼？我們來幫你解決</h2>
        <p class="mt-3 md:mt-4 text-base md:text-lg subtle">
          不要再把「現在要吃什麼」當口頭禪了，朋友都聽膩了。
        </p>
        <ul class="mt-6 md:mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          <li v-for="m in metrics" :key="m.t" class="card p-3 md:p-4 text-center">
            <div class="text-xl md:text-2xl font-extrabold">{{ m.v }}</div>
            <div class="text-xs md:text-sm subtle">{{ m.t }}</div>
          </li>
        </ul>
      </div>
      <div class="relative animate-fadeUp" style="animation-delay: 0.15s">
        <div class="card p-2 md:p-5 shadow-lift">
          <img
            class="rounded-xl h-[220px] w-full object-cover md:h-auto"
            alt="App 預覽"
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const metrics = [
  { v: "5 秒", t: "平均決策時間" },
  { v: "10,000+", t: "替你的朋友減少麻煩的次數" },
  { v: "我哪知道", t: "已替用戶節省的猶豫次數" },
];
</script>
