<template>
  <!-- 手機外框 -->
  <div
    class="relative mx-auto w-full max-w-[260px] aspect-[3/4] rounded-[2rem] border border-brand-100 bg-white shadow-soft overflow-hidden"
    aria-hidden="true"
  >
    <!-- 喇叭槽 -->
    <div
      class="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-full bg-brand-100"
    ></div>

    <!-- 畫面底色 -->
    <div class="absolute inset-0 bg-gradient-to-b from-brand-50 to-white p-4">
      <!-- 變體：滑卡 -->
      <div v-if="variant === 'swipe'" class="h-full relative">
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="relative w-full max-w-[180px]">
            <div
              class="absolute -top-3 -left-3 rotate-[-6deg] opacity-80 rounded-2xl h-36 bg-white border border-brand-100 shadow-soft"
            ></div>
            <div
              class="absolute top-0 left-0 rotate-[4deg] opacity-90 rounded-2xl h-40 bg-white border border-brand-100 shadow-soft"
            ></div>
            <div
              class="relative rounded-2xl h-44 bg-white border border-brand-100 shadow-soft overflow-hidden"
            >
              <div
                class="h-16 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=60&w=600&auto=format&fit=crop')] bg-cover bg-center"
              ></div>
              <div class="p-3">
                <div class="h-3 w-24 rounded bg-brand-200/60 mb-2"></div>
                <div class="h-2.5 w-32 rounded bg-brand-100/80"></div>
              </div>
            </div>
          </div>
        </div>
        <!-- 手勢箭頭 -->
        <div class="absolute right-3 top-1/2 -translate-y-1/2 text-brand-600/70 text-2xl">
          ➜
        </div>
      </div>

      <!-- 變體：一鍵直達 -->
      <div
        v-else-if="variant === 'tap'"
        class="h-full flex flex-col items-center justify-center"
      >
        <div
          class="w-full max-w-[200px] rounded-2xl border border-brand-100 bg-white shadow-soft p-3"
        >
          <div
            class="h-28 rounded-xl bg-[url('https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=60&w=600&auto=format&fit=crop')] bg-cover bg-center"
          ></div>
          <div class="mt-3 h-3 w-28 rounded bg-brand-200/60"></div>
          <div class="mt-1 h-2.5 w-36 rounded bg-brand-100/80"></div>
          <button
            class="mt-3 w-full py-2 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition"
          >
            一鍵前往
          </button>
        </div>
      </div>

      <!-- 變體：收藏習慣 -->
      <div v-else class="h-full flex items-center justify-center">
        <div class="w-full max-w-[200px] space-y-2">
          <div
            v-for="i in 3"
            :key="i"
            class="flex items-center gap-3 rounded-xl border border-brand-100 bg-white p-3 shadow-soft"
          >
            <div
              class="w-10 h-10 rounded-lg bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?q=60&w=400&auto=format&fit=crop')] bg-cover bg-center"
            ></div>
            <div class="flex-1">
              <div class="h-3 w-24 rounded bg-brand-200/60 mb-1"></div>
              <div class="h-2.5 w-16 rounded bg-brand-100/80"></div>
            </div>
            <div class="text-brand-600">❤</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: "swipe", // 'swipe' | 'tap' | 'habit'
  },
});
</script>
