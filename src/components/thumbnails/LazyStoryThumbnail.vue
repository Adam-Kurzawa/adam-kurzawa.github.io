<script setup>
import StoryThumbnail from './StoryThumbnail.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'
import { numberify } from '@/utils/numberify'

const props = defineProps([ 'metadata' ])

const imageSrc = useStaticAsset(`${props.metadata.documentId}.jpg`)
</script>

<template>
    <StoryThumbnail :title="props.metadata.title" 
                    :href="props.metadata.href"
                    :img="imageSrc"
                    :publication-date="props.metadata.publicationDate" 
                    :description="props.metadata.description" 
                    :audio="props.metadata.youTubeVideoId" 
                    :series="props.metadata.series"
                    :tags="props.metadata.tags"
                    :chapters-count="props.metadata.chaptersCount"
                    :characters-count="numberify(Number(props.metadata.charactersCount))"
    />
</template>
