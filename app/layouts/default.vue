<script setup lang="ts">
import AppBar from "~/components/layout/AppBar.vue";
import Footer from "~/components/layout/Footer.vue";
import GrungeEffect from "~/components/ui/grunge/GrungeEffect.vue";
</script>

<template>
  <div class="overflow-hidden">
    <GrungeEffect />
    <slot />
  </div>
</template>
