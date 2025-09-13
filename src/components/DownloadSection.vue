<template>
  <section id="download" class="py-12 md:py-16">
    <div class="card p-6 md:p-10 grid md:grid-cols-2 gap-6 md:gap-8 items-center">
      <div>
        <h3 class="text-xl md:text-3xl font-extrabold">即將上架，先卡位</h3>
        <p class="mt-2 text-sm md:text-base subtle">
          加入候補名單，第一時間取得下載連結與早鳥福利。
        </p>
        <div class="mt-4 md:mt-6 flex flex-wrap items-center gap-3">
          <button class="btn btn-primary" @click="showModal = true">加入候補</button>
          <a class="btn btn-ghost" href="#faq">了解更多</a>
        </div>
      </div>

      <div
        class="flex md:justify-end items-center gap-4 md:gap-6 flex-col md:flex-row mt-4 md:mt-0"
      >
        <div class="card p-3 md:p-4">
          <img
            class="w-28 h-28 md:w-32 md:h-32"
            alt="QR"
            loading="lazy"
            src="/public/下載.png"
          />
        </div>
        <div
          class="text-xs md:text-sm subtle max-w-[14rem] md:max-w-[12rem] text-center md:text-left"
        >
          掃描 QR 儲存頁面，正式上線會自動導向下載。
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="card bg-white p-6 rounded-xl w-[90%] max-w-md">
        <h4 class="text-lg font-bold mb-3">填入 Email 加入候補</h4>
        <input
          v-model="email"
          type="email"
          placeholder="example@email.com"
          class="input input-bordered w-full mb-4"
        />
        <div class="flex justify-end gap-3">
          <button class="btn btn-ghost" @click="showModal = false">取消</button>
          <button class="btn btn-primary" @click="submitEmail">送出</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const showModal = ref(false);
const email = ref("");

const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1416447943187107880/_yJO_W3aVo66wym2lVDnHwuOvw9XZYmyY8kQvueQ7PYHL70pLUrfcVEDQw7b10f2khwf";

const submitEmail = async () => {
  if (!email.value) {
    alert("請輸入 Email");
    return;
  }

  try {
    await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        embeds: [
          {
            title: "新的候補名單 🎉",
            description: `📩 **Email:** ${email.value}`,
            color: 0x00bfff, // Discord embed 藍色
            footer: { text: "要吃什麼APP 候補系統" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });

    alert("成功加入候補！");
    showModal.value = false;
    email.value = "";
  } catch (err) {
    alert("提交失敗，請稍後再試");
    console.error(err);
  }
};
</script>
