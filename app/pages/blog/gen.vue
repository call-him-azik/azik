<script setup lang="ts">
import GrungeEffect from "~/components/ui/grunge/GrungeEffect.vue";

const props = defineProps({
  title: String,
  date: String,
});

const { storyRef, isGenerating, generateAndDownload } = useStoryGenerator();
</script>

<template>
  <div class="w-full flex flex-row justify-center items-center">
    <GrungeEffect />

    <div
      ref="storyRef"
      class="story-container bg-[#202020] rounded-[3rem] py-12 px-10 flex flex-col gap-[2rem] w-[35rem] grunge-effect"
    >
      <div class="px-12 w-full text-center">
        <h2 class="l-header-effect text-[6rem] l-spacing-md">AZIK</h2>
      </div>

      <div
        class="flex flex-col justify-center h-full px-12 relative z-10 gap-[2rem]"
      >
        <h1 class="l-header-effect text-[6rem] l-spacing-sm">
          {{ props.title }}
        </h1>

        <div
          class="bg-white text-black inline-block p-4 text-3xl font-bold uppercase self-start rotate-2"
        >
          New Article
        </div>
      </div>

      <div class="px-12 text-center">
        <p class="text-zinc-500 text-2xl font-mono">Read Here</p>
        <div class="text-white text-4xl">↓</div>
      </div>

      <div class="h-10"></div>
    </div>
  </div>
  <div class="w-full flex flex-row items-center justify-center p-10">
    <button
      class="grunge-effect w-[15rem] rounded-[1.5rem] text-center mx-12 py-[2rem] border-4 border-white bg-transparent hover:bg-white/5 transition-colors disabled:opacity-50"
      @click="generateAndDownload"
      :disabled="isGenerating"
    >
      <p class="text-[2rem] text-white font-bold uppercase">
        {{ isGenerating ? "GENERATING..." : "SHARE" }}
      </p>
    </button>
  </div>
</template>
