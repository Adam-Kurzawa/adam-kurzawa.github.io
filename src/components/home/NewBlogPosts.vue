<script setup>
import Header2 from '../system/Header2.vue'
import Hyperlink from '../system/Hyperlink.vue'
import LazyBlogThumbnail from '../thumbnails/LazyBlogThumbnail.vue'

// posts: najnowsze wpisy, przekazane przez stronę Astro
const props = defineProps([ 'posts' ])
</script>

<template>
    <section v-if="props.posts?.length" class="max-w-7xl mx-auto px-6 py-20">
        <div class="flex justify-between items-end mb-12">
            <Header2 value="Najnowsze artykuły z bloga" />
            <Hyperlink value="Zobacz wszystkie" href="/blog/"/>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
          <LazyBlogThumbnail v-for="post in props.posts" :key="post.documentId" :metadata="post" />
        </div>
    </section>
</template>
