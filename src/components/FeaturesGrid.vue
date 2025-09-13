<template>
  <section id="features" class="py-16">
    <SectionHeading title="把猶豫變成一鍵" subtitle="從挑餐到下單，中間不再繞路" />
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="f in features"
        :key="f.title"
        class="card p-6 hover:shadow-lift transition"
      >
        <div
          class="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-100 text-amber-700 mb-4"
        >
          <component :is="f.icon" class="w-6 h-6" />
        </div>
        <h3 class="font-extrabold text-lg">{{ f.title }}</h3>
        <p class="mt-2 subtle">{{ f.desc }}</p>
      </article>
    </div>
  </section>
</template>
<script setup>
import SectionHeading from "./SectionHeading.vue";
// 簡單 inline SVG，避免外部依賴
const IconSwipe = {
  template:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 12h6m6 0h6M8 7l1-1 3 3-3 3-1-1 2-2-2-2zm8 0l-1-1-3 3 3 3 1-1-2-2 2-2z"/></svg>',
};
const IconBolt = {
  template:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
};
const IconHeart = {
  template:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.35-9-8.5C1 8 4 5 7.5 5A5.5 5.5 0 0112 8a5.5 5.5 0 014.5-3C20 5 23 8 21 12.5 19 16.65 12 21 12 21z"/></svg>',
};
const IconTune = {
  template:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h8v2H3V6zm10 0h8v2h-8V6zM7 11h10v2H7v-2zm-4 5h8v2H3v-2zm10 0h8v2h-8v-2z"/></svg>',
};
const IconMap = {
  template:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3l6 2 6-2v18l-6 2-6-2-6 2V5l6-2zm0 2v14l6 2V7L9 5z"/></svg>',
};
const IconHandshake = {
  template:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 11l3-3 3 3 6-2-2 6-7 5-7-5-2-6 6 2z"/></svg>',
};

const features = [
  { icon: IconSwipe, title: "滑卡決策", desc: "左右滑幾張就定案，不再菜單海裡迷航。" },
  { icon: IconBolt, title: "一鍵直達", desc: "決定後直接打開外送店家頁或導航到店。" },
  { icon: IconTune, title: "條件即時", desc: "距離、預算、口味、營業中等條件一次到位。" },
  { icon: IconHeart, title: "收藏常吃", desc: "喜歡的店一鍵收藏，下次更快。" },
  { icon: IconHandshake, title: "合作導流", desc: "替外送與餐廳帶來實際成交（GMV）。" },
  { icon: IconMap, title: "到店也順", desc: "外帶外食一樣好用，直接導航到店。" },
];
</script>
