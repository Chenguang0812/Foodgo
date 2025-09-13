<template>
  <section class="py-12 md:py-16">
    <SectionHeading title="一眼看懂介面" />
    <div
      class="relative card p-2 overflow-hidden"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
    >
      <div
        class="flex transition-transform duration-500"
        :style="{ transform: `translateX(-${current * 100}%)` }"
      >
        <div v-for="(s, i) in shots" :key="i" class="min-w-full">
          <img
            :src="s"
            class="w-full h-[320px] md:h-[420px] object-cover rounded-xl"
            alt="App 畫面"
          />
        </div>
      </div>
      <div class="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        <button
          v-for="(s, i) in shots"
          :key="i"
          @click="go(i)"
          :class="[
            'w-2.5 h-2.5 rounded-full',
            current === i ? 'bg-brand-700' : 'bg-brand-200',
          ]"
        ></button>
      </div>
      <button
        @click="prev"
        class="absolute left-2 top-1/2 -translate-y-1/2 btn btn-ghost"
      >
        ‹
      </button>
      <button
        @click="next"
        class="absolute right-2 top-1/2 -translate-y-1/2 btn btn-ghost"
      >
        ›
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import SectionHeading from "./SectionHeading.vue";
const shots = [
  "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop",
];
const current = ref(0);
let timer;
const next = () => (current.value = (current.value + 1) % shots.length);
const prev = () => (current.value = (current.value - 1 + shots.length) % shots.length);
const go = (i) => (current.value = i);
onMounted(() => {
  timer = setInterval(next, 4500);
});
onBeforeUnmount(() => clearInterval(timer));

// 手機滑動手勢（簡潔版）
let startX = 0,
  deltaX = 0,
  touching = false;
function onTouchStart(e) {
  touching = true;
  startX = e.touches[0].clientX;
  deltaX = 0;
  clearInterval(timer);
}
function onTouchMove(e) {
  if (!touching) return;
  deltaX = e.touches[0].clientX - startX;
}
function onTouchEnd() {
  if (!touching) return;
  if (Math.abs(deltaX) > 40) {
    deltaX < 0 ? next() : prev();
  }
  touching = false;
  timer = setInterval(next, 4500);
}
</script>
