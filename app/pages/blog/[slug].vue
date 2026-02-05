<script setup lant="ts">
import StoriesGenerator from "~/components/StoriesGenerator.vue";

const route = useRoute();
const slug = route.params.slug;
const { data: post, pending } = await useAsyncData(`blog-${slug}`, () => {
  return queryCollection("blog").path(`/blog/${slug}`).first();
});

definePageMeta({
  layout: "blog-post",
});
</script>

<template>
  <main class="">
    <ContentRenderer v-if="post" :value="post" />

    <div
      v-else-if="pending"
      class="w-full h-[50rem] flex flex-col items-center justify-center gap-[2rem]"
    >
      <p class="header-effect text-[2rem] grunge-effect">Завантаження...</p>
    </div>

    <div
      v-else
      class="w-full h-[50rem] flex flex-col items-center justify-center gap-[2rem] grunge-effect"
    >
      <h1 class="l-header-effect text-[8rem]">404</h1>
      <p class="header-effect text-[2rem]">Post not found</p>
    </div>
    <StoriesGenerator :title="post.title" :date="post.date" />
  </main>
</template>
