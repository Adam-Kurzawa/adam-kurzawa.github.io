<script setup>
import { ref } from 'vue'
import { useTranslation } from '@/utils/useTranslation'
import HighlightedTag from './../system/HighlightedTag.vue'
import AlternataThumbnail from '../thumbnails/AlternataThumbnail.vue'
import ViewHeader from '../system/ViewHeader.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'

const t = useTranslation()

const stories = ref([
    {
        cover: useStaticAsset('walhalla.jpg'),
        key: 'walhalla'
    },
    {
        cover: useStaticAsset('laniakea.jpg'),
        key: 'laniakea'
    },
    {
        cover: useStaticAsset('nowa_baśń.jpg'),
        key: 'slavic'
    },
    {
        cover: useStaticAsset('solstice.jpg'),
        key: 'solstice'
    },
    {
        cover: useStaticAsset('timestar.jpg'),
        key: 'timestar'
    },
    {
        cover: useStaticAsset('revelations.jpg'),
        key: 'revelations'
    },
    {
        cover: useStaticAsset('timestar.jpg'),
        key: 'dinoverse'
    },
    {
        cover: useStaticAsset('timestar.jpg'),
        key: 'rome'
    },
    {
        cover: useStaticAsset('timestar.jpg'),
        key: 'kemetverse'
    },
    {
        cover: useStaticAsset('timestar.jpg'),
        key: 'piasts'
    }
])

</script>

<template>
    <section class="bg-slate-50 dark:bg-slate-900 py-24">
        <div class="max-w-7xl mx-auto px-6">
            <div class="mb-16">
                <div class="flex items-center gap-3 mb-4">
                    <HighlightedTag :value="t('alternata-card.launch')" />
                </div>
                <ViewHeader :title="t('alternata-card.title')" :description="t('alternata-card.text')" />
            </div>
            <!-- flex zamiast grida, żeby niepełny ostatni rząd był wyśrodkowany; szerokości = kolumny 1/2/4 z odstępem 1rem -->
            <div class="flex flex-wrap justify-center gap-4">
                <AlternataThumbnail v-for="story in stories" :key="story.key" class="w-full md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]" :title="t(`alternata-card.stories.${story.key}.title`)" :img="story.cover" :description="t(`alternata-card.stories.${story.key}.description`)" />
            </div>
        </div>
    </section>
</template>
