<template>
    <div class="w-full flex flex-col items-center overflow-scroll">
        <MainHeader />
    <StatsContainer />
    <Divider />
    <LatestPostsContainer />
    <Divider />
    <ActiveProjectsContainer />
    </div>
</template>

<script setup lang="ts">
import Divider from '~/components/ui/divider/Divider.vue';

useSeoMeta({
  title: 'A3IK | Portfolio',
})
</script>