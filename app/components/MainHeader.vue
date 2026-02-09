<script setup lang="ts">
import type { transform } from 'typescript';

const cards = [
  { 
    id: 'it', 
    title: 'IT', 
    rotation: '-15deg', 
    initialZ: 'z-10',
    url: '/header_card_2.png'
  },
  { 
    id: 'streaming', 
    title: 'СТРІМІНГ', 
    rotation: '0deg', 
    initialZ: 'z-30',
    url: '/header_card_1.png'
  }, 
  { 
    id: 'life', 
    title: 'Життя', 
    rotation: '15deg', 
    initialZ: 'z-10',
    url: '/header_card_3.png'
  }
];
</script>

<template>
  <div class="relative w-full h-[60rem] overflow-auto">
    <NuxtImg
      src="/header_bg.png"
      class="absolute inset-0 w-full h-full object-cover z-[-99]"
    />
    <div class="absolute inset-0 inner-block-effect grunge-effect pointer-events-none inner-block-effect"></div>

    <div class="w-full h-full flex 2xl:flex-row xl:flex-row flex-col-reverse justify-evenly items-center 2xl:px-50 xl:px-50 py-30 gap-[5rem]">
      
      <div class="flex flex-col gap-10">
        <div class="flex flex-col">
          <h1 class="l-header-effect text-[90px] spacing-md header-shadow-md-3d grunge-effect text-center">Your way!</h1>
        <h1 class="l-header-effect text-[90px] spacing-md header-shadow-md-3d grunge-effect text-center">My Path!</h1>
        </div>
        <h4 class="text-effect text-[25px] spacing-sm header-shadow-md-3d grunge-effect text-center">That's why you here!</h4>
      </div>

      <div class="flex items-center justify-center -space-x-32 relative h-full w-[60rem]">
        <div
          v-for="card in cards"
          :key="card.id"
          class="group relative transition-all duration-500 ease-out cursor-pointer hover:z-[100]"
          :class="[card.initialZ]"
          :style="{ transform: `rotate(${card.rotation})` }"
        >
          <div class="w-[320px] h-[450px] transition-transform duration-500 group-hover:scale-110 overflow-hidden grunge-effect">
            <NuxtImg
              :src="card.url"
              class="w-full h-full object-contain rounded-2xl"
              :alt="card.title"
            />
          </div>
        </div>
      </div>

    </div>
  </div>
</template>