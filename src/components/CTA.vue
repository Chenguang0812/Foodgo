<template>
  <section id="waitlist" class="py-16">
    <div class="card p-8 text-center">
      <h3 class="text-2xl font-extrabold">想第一時間試用？</h3>
      <p class="mt-2 subtle">留下 email，我們上線就通知你。</p>
      <form
        class="mt-6 flex flex-col sm:flex-row gap-3 justify-center"
        @submit.prevent="onSubmit"
      >
        <input
          v-model="email"
          type="email"
          required
          placeholder="你的 email"
          class="w-full sm:w-80 px-4 py-3 rounded-xl border border-amber-200 focus:outline-none focus:ring-2 focus:ring-brand-300"
        />
        <button class="btn btn-primary" type="submit">加入候補</button>
      </form>
      <p v-if="ok" class="mt-3 text-emerald-600">已收到，謝謝！</p>
    </div>
  </section>
</template>
<script setup>
import { ref } from "vue";
const email = ref("");
const ok = ref(false);
const onSubmit = () => {
  ok.value = true;
  email.value = "";
};
</script>
