<script setup lang="ts">
import GrungeEffect from "~/components/ui/grunge/GrungeEffect.vue";
import { Icon } from '@iconify/vue'

const props = defineProps({
  title: String,
  date: String,
});

const { storyRef, isGenerating, generateAndDownload } = useStoryGenerator();
</script>
<!---->
<template>
  <div class="p-10 grunge-effect w-full">
    <div class="bg-[#131313] rounded-[7rem] flex flex-row justify-around w-full gap-1 p-10">
      
    <div class="w-full flex flex-row justify-center items-center">
    <GrungeEffect />

    <div
      ref="storyRef"
      class="story-container bg-[#202020] rounded-[3rem] py-12 px-10 flex flex-col gap-[2rem] w-[35rem]"
    >
      <div class="px-12 w-full text-center">
        <h2 class="l-header-effect text-[6rem] spacing-md">AZIK</h2>
      </div>

      <div
        class="flex flex-col justify-center h-full px-12 relative z-10 gap-[2rem]"
      >
        <h1 class="l-header-effect text-[6rem] spacing-sm">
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
  <div class="w-full flex flex-col items-center justify-center gap-8">
    <p class="header-effect text-[30px] text-center">Like it? Share it with  your friends</p>
    <div class="flex flex-row gap-3">
      <Icon 
      icon="mdi:instagram" 
      class="h-[3rem] w-[3rem] "
    />
    <Icon 
      icon="mdi:discord" 
      class="h-[3rem] w-[3rem]"
    />
    <Icon 
      icon="mdi:telegram" 
      class="h-[3rem] w-[3rem]"
    />
    </div>
    <button
      class=" w-[20rem] rounded-[1.5rem] text-center mx-12 py-[2rem] border-4 border-white bg-transparent hover:bg-white/5 transition-colors disabled:opacity-50"
      @click="generateAndDownload"
      :disabled="isGenerating"
    >
      <p class="text-[2rem] text-white font-bold uppercase">
        {{ isGenerating ? "GENERATING..." : "SHARE" }}
      </p>
    </button>
  </div>
    </div>
  </div>
</template>
