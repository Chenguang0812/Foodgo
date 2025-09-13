<template>
  <div :class="['mb-10', align === 'center' ? 'text-center max-w-2xl mx-auto' : '']">
    <div v-if="eyebrow" class="badge mb-3">{{ eyebrow }}</div>
    <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight">{{ title }}</h2>
    <p v-if="subtitle" class="mt-3 subtle">{{ subtitle }}</p>
  </div>
</template>
<script setup>
defineProps({
  align: { type: String, default: "center" },
  eyebrow: { type: String, default: "" },
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
});
</script>
