<template>
  <section id="how" class="py-12 md:py-16 scroll-mt-32" aria-labelledby="how-heading">
    <SectionHeading
      :eyebrow="'怎麼用'"
      :title="'三步到位'"
      :subtitle="'不需要學習成本，打開就會用'"
    />
    <ol class="grid md:grid-cols-3 gap-5 md:gap-8">
      <li
        v-for="(s, idx) in steps"
        :key="s.t"
        class="card group p-5 md:p-6 hover:shadow-lift transition"
      >
        <PhoneMock :variant="s.v" />
        <div class="mt-4 md:mt-5 flex items-start gap-3">
          <div
            class="shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-extrabold"
          >
            {{ idx + 1 }}
          </div>
          <div>
            <h3 class="font-extrabold text-base md:text-lg">{{ s.t }}</h3>
            <p class="mt-1 text-sm md:text-base subtle">{{ s.d }}</p>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup>
import SectionHeading from "./SectionHeading.vue";
import PhoneMock from "./PhoneMock.vue";
const steps = [
  { v: "swipe", t: "滑一滑", d: "根據位置與演算法，在附近店家快速收斂選擇。" },
  { v: "tap", t: "按一下", d: "決定後一鍵外送或導航到店。" },
  { v: "habit", t: "常用更快", d: "收藏常吃、提醒回訪；用越多越貼近你。" },
];
</script>
