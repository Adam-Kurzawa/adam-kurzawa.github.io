<script setup>
import { useAudioStore } from '@/stores/audio'
import StoryThumbnail from './StoryThumbnail.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'
import { numberify } from '@/utils/numberify'
import { showAudioPlayer } from '@/lib/flags.js'
import { epubUrl } from '@/lib/urls.js'

const props = defineProps([ 'metadata' ])

const audioStore = useAudioStore()
const imageSrc = useStaticAsset(`${props.metadata.documentId}.jpg`)

const listenTo = () => {
    audioStore.setAudioBook(props.metadata.youTubeVideoId, props.metadata.series, imageSrc)
}
</script>

<template>
    <StoryThumbnail :title="props.metadata.title" 
                    :href="props.metadata.href"
                    :epub-href="epubUrl(props.metadata.documentId)"
                    :img="imageSrc"
                    :publication-date="props.metadata.publicationDate" 
                    :isbn="props.metadata.isbn"
                    :description="props.metadata.description" 
                    :audio="props.metadata.youTubeVideoId"
                    :audio-on-you-tube="props.metadata.audioOnYouTube || !showAudioPlayer"
                    @listen-to="listenTo" 
                    :series="props.metadata.series"
                    :tags="props.metadata.tags"
                    :chapters-count="props.metadata.chaptersCount"
                    :characters-count="numberify(Number(props.metadata.charactersCount))"
    />
</template>
