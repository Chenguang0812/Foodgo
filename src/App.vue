<template>
  <div class="min-h-screen bg-soft relative overflow-hidden">
    <div class="decor"></div>
    <NavBar />
    <main class="container pt-4 md:pt-6">
      <Transition name="fade" mode="out-in">
        <router-view />
      </Transition>
    </main>
    <FooterBar />
  </div>
</template>

<script setup>
import NavBar from "./components/NavBar.vue";
import FooterBar from "./components/FooterBar.vue";
function scrollToId(selector) {
  const header = document.querySelector("header.sticky");
  const h = header ? header.getBoundingClientRect().height : 0;
  const el = document.querySelector(selector);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.pageYOffset - h - 8;
  window.scrollTo({ top: y, behavior: "smooth" });
}
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
