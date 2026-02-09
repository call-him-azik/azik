<script setup lang="ts">
import type { transform } from "typescript";

const cards = [
  {
    id: "it",
    title: "IT",
    rotation: "-15deg",
    initialZ: "z-10",
    url: "/header_card_2.png",
  },
  {
    id: "streaming",
    title: "СТРІМІНГ",
    rotation: "0deg",
    initialZ: "z-30",
    url: "/header_card_1.png",
  },
  {
    id: "life",
    title: "Життя",
    rotation: "15deg",
    initialZ: "z-10",
    url: "/header_card_3.png",
  },
];
</script>

<template>
  <div class="relative h-screen w-full overflow-hidden">
    <NuxtImg
      src="/header_bg_1.png"
      class="absolute inset-0 w-full h-full object-cover z-[-99]"
    />

    <div class="relative z-10 h-full w-full max-w-[1920px] mx-auto">
      <div
        class="absolute top-[10%] left-[50%] translate-x-[-50%] w-[30%] text-center"
      >
        <div class="grunge-box p-6 bg-[#d4c5b4] text-black -rotate-2">
          <h1 class="font-levi-brush text-6xl mb-2">Veris</h1>
          <p class="font-prata text-2xl mb-6">Peuleius Veritatis</p>
          <button
            class="font-slab px-8 py-3 bg-black text-[#d4c5b4] border-2 border-[#d4c5b4] hover:bg-[#d4c5b4] hover:text-black transition-colors grunge-button"
          >
            MORE
          </button>
        </div>
      </div>

      <div class="absolute top-[40%] left-[5%]">
        <h2
          class="font-prata text-4xl -rotate-90 origin-left text-[#d4c5b4] opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
        >
          MAIN PAGE
        </h2>
      </div>

      <div
        class="absolute top-[22%] right-[4%] w-[28%] h-[55%] flex flex-col justify-center items-center px-8"
      >
        <div class="font-prata text-black text-center space-y-6 rotate-1">
          <h3 class="text-3xl font-levi-brush mb-8 text-red-900">
            MENU GRUNGE
          </h3>
          <ul class="text-4xl space-y-4">
            <li class="hover:text-red-700 cursor-pointer transition-colors">
              <a href="#train">Train</a>
            </li>
            <li class="hover:text-red-700 cursor-pointer transition-colors">
              <a href="#want">Want</a>
            </li>
            <li class="hover:text-red-700 cursor-pointer transition-colors">
              <a href="#menu">Menu</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
