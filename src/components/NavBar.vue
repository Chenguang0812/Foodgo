<template>
  <header
    ref="headerEl"
    class="sticky top-0 z-50 bg-white/75 backdrop-blur border-b border-brand-100"
  >
    <div class="container h-16 flex items-center justify-between">
      <router-link
        to="/"
        class="flex items-center gap-2 font-extrabold text-xl text-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-300 rounded-lg px-1"
      >
        <span class="inline-block w-8 h-8 rounded-xl bg-brand-200"></span>
        要吃什麼
      </router-link>

      <!-- 桌面 -->
      <nav class="hidden md:flex items-center gap-8 text-slate-700">
        <router-link class="hover:text-brand-700" to="/">首頁</router-link>
        <router-link class="hover:text-brand-700" to="/about">關於</router-link>
      </nav>

      <!-- 右側 CTA / 漢堡 -->
      <div class="flex items-center gap-2">
        <a
          href="#waitlist"
          class="btn btn-ghost hidden sm:inline-flex"
          @click.prevent="smoothScroll('#waitlist')"
          >加入候補</a
        >
        <a
          href="#download"
          class="btn btn-primary hidden sm:inline-flex"
          @click.prevent="smoothScroll('#download')"
          >下載通知</a
        >
        <button
          @click="open = true"
          class="md:hidden btn btn-ghost"
          aria-label="開啟選單"
        >
          ☰
        </button>
      </div>
    </div>
  </header>

  <!-- 手機 Sidebar（不新增檔，直接放這裡） -->
  <Teleport to="body">
    <transition name="fade">
      <div v-if="open" class="fixed inset-0 z-[60] bg-black/30" @click="closeSidebar" />
    </transition>
    <transition name="slide">
      <aside
        v-if="open"
        class="fixed inset-y-0 right-0 z-[70] w-72 max-w-[85%] bg-white shadow-lift p-5 flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2 font-extrabold text-lg text-brand-700">
            <span class="inline-block w-7 h-7 rounded-xl bg-brand-200"></span> 要吃什麼
          </div>
          <button class="btn btn-ghost" @click="closeSidebar" aria-label="關閉">✕</button>
        </div>
        <nav class="mt-6 flex flex-col gap-3 text-slate-800">
          <router-link @click="closeAndGo('/')" to="/" class="py-2">首頁</router-link>
          <router-link @click="closeAndGo('/about')" to="/about" class="py-2"
            >關於</router-link
          >
          <a href="#how" class="py-2" @click.prevent="goAndClose('#how')">怎麼用</a>
          <a href="#hooked" class="py-2" @click.prevent="goAndClose('#hooked')"
            >為何上手</a
          >
          <a href="#faq" class="py-2" @click.prevent="goAndClose('#faq')">常見問題</a>
        </nav>
        <div class="mt-auto pt-4 space-y-2">
          <a
            href="#download"
            class="btn btn-primary w-full"
            @click.prevent="goAndClose('#download')"
            >下載通知</a
          >
          <a
            href="#waitlist"
            class="btn btn-ghost w-full"
            @click.prevent="goAndClose('#waitlist')"
            >加入候補</a
          >
        </div>
      </aside>
    </transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
const open = ref(false);
const headerEl = ref(null);
function getHeaderH() {
  return headerEl.value ? headerEl.value.getBoundingClientRect().height : 0;
}
function smoothScroll(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.pageYOffset - getHeaderH() - 8;
  window.scrollTo({ top: y, behavior: "smooth" });
}
function goAndClose(sel) {
  smoothScroll(sel);
  closeSidebar();
}
function closeAndGo() {
  closeSidebar();
}
function closeSidebar() {
  open.value = false;
}
function onKeydown(e) {
  if (e.key === "Escape") closeSidebar();
}
watch(open, (v) => {
  document.documentElement.style.overflow = v ? "hidden" : "";
});
onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.25s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
