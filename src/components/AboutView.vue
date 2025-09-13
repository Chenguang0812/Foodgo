<template>
  <section class="py-12 md:py-16">
    <SectionHeading
      eyebrow="關於我們"
      title="把猶豫變成一種享受"
      subtitle="我們專注把決策做簡單，讓吃變得更快樂。"
    />
    <div class="grid md:grid-cols-2 gap-8 md:gap-10 max-w-6xl mx-auto">
      <article class="prose prose-slate max-w-none prose-p:leading-relaxed">
        <p>
          「要吃什麼」不是外送服務，我們只做一件事：在你最需要做決定的時候，給你剛好的選擇，並且立刻可執行。沒有學習成本、沒有繁瑣步驟，幾張卡就能定案。
        </p>
        <p>
          我們從日常情境出發：午餐、晚餐、週末聚餐與外帶回家。每一個情境都有不同限制──距離、預算、口味與是否營業中。產品的工作，就是把這些限制默默處理好，讓選擇變容易。
        </p>
        <p>
          我們相信，好的決策會帶來更好的生活節奏：少猶豫一分鐘，就多享受一口。這是我們持續打磨介面與互動的原因。
        </p>
      </article>
      <aside class="card p-5 md:p-6">
        <h3 class="font-extrabold text-base md:text-lg">我們的原則</h3>
        <ul class="mt-3 space-y-2 text-slate-700 text-sm md:text-base">
          <li>• 打開就會用，單手完成。</li>
          <li>• 三步以內抵達可執行的選項。</li>
          <li>• 每天有新鮮感，但不打擾。</li>
          <li>• 收藏與偏好讓下次更快。</li>
        </ul>
      </aside>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from "../components/SectionHeading.vue";
</script>
