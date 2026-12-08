<script setup>
import BlogThumbnail from './BlogThumbnail.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'

const props = defineProps([ 'metadata' ])

const imageSrc = useStaticAsset(`${props.metadata.documentId}.jpg`)
</script>

<template>
    <BlogThumbnail :title="props.metadata.title" 
		           :href="props.metadata.href"
		           :img="imageSrc" 
		           :publication-date="props.metadata.publicationDate" 
		           :description="props.metadata.description" 
				   :tags="props.metadata.tags"
	/>
</template>
