<script setup lang="ts">
import Divider from '~/components/ui/divider/Divider.vue';
import GrungeEffect from '~/components/ui/grunge/GrungeEffect.vue';

useSeoMeta({
  title: 'A3IK | Portfolio',
})
</script>

<template>
  <div class="flex flex-col items-center">
    <MainHeader />
    <StatsContainer />
    <Divider />
    <LatestPostsContainer />
    <Divider />
    <ActiveProjectsContainer />
  </div>
</template>
