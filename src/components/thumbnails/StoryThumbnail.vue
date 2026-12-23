<script setup>
import { computed } from 'vue';
import BarcodeIcon from '../icons/BarcodeIcon.vue';
import CalendarIcon from '../icons/CalendarIcon.vue';
import DocumentIcon from '../icons/DocumentIcon.vue';
import DownloadIcon from '../icons/DownloadIcon.vue';
import HashIcon from '../icons/HashIcon.vue';
import HeadphonesIcon from '../icons/HeadphonesIcon.vue';
import OpenBookIcon from '../icons/OpenBookIcon.vue';
import SeriesIcon from '../icons/SeriesIcon.vue';
import ShareIcon from '../icons/ShareIcon.vue';
import IconButton from '../system/IconButton.vue';
import PrimaryButton from '../system/PrimaryButton.vue';
import SecondaryButton from '../system/SecondaryButton.vue';
import { storiesUrl, youTubeUrl } from '@/lib/urls.js';

const props = defineProps([ 'title', 'href', 'img', 'series', 'tags', 'publicationDate', 'isbn', 'chaptersCount', 'charactersCount', 'description', 'audio', 'audioOnYouTube', 'epubHref' ])
defineEmits([ 'listen-to', 'share' ])

const facts = computed(() => [
    { label: 'Data wydania', icon: CalendarIcon, value: props.publicationDate },
    { label: 'ISBN', icon: BarcodeIcon, value: props.isbn },
    { label: 'Rozdziały', icon: HashIcon, value: props.chaptersCount },
    { label: 'Znaki', icon: DocumentIcon, value: props.charactersCount }
].filter(fact => fact.value))
</script>

<template>
    <article class="story group">
        <!-- Cała okładka (2:3), bez przycinania: część z nich ma tytuł przy samej krawędzi.
             Pod nią rozmyta kopia, która daje poświatę w kolorach okładki. -->
        <a :href="props.href" class="story-cover relative block self-start" tabindex="-1" aria-hidden="true">
            <img class="absolute inset-0 w-full h-full translate-y-3 scale-95 blur-xl saturate-150 opacity-50 group-hover:opacity-80 transition-opacity duration-500" :src="props.img" alt="">
            <div class="relative aspect-[2/3] overflow-hidden rounded-[0.375rem] ring-1 ring-black/10 dark:ring-white/10">
                <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" :src="props.img" alt="">
            </div>
        </a>

        <header class="story-head self-end md:self-auto">
            <a v-if="props.series" :href="storiesUrl(props.series)" class="inline-flex items-center gap-1.5 mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <SeriesIcon class="shrink-0" size="14" />
                Cykl {{ props.series }}
            </a>
            <h2 class="text-[1.23rem] md:text-4xl font-['Playfair_Display'] font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors leading-tight tracking-tight text-balance">
                <a :href="props.href">{{ props.title }}</a>
            </h2>
        </header>

        <div class="story-body">
            <p class="text-lg md:text-[1.0625rem] leading-relaxed text-slate-600 dark:text-slate-300 max-w-[62ch] text-pretty">{{ props.description }}</p>
            <ul v-if="props.tags?.length" class="mt-4 flex flex-wrap gap-1.5" aria-label="Tagi">
                <li v-for="tag in props.tags" :key="tag" class="px-2.5 py-0.5 rounded-full text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">{{ tag }}</li>
            </ul>
        </div>

        <dl class="story-facts flex flex-wrap lg:flex-col gap-x-8 gap-y-4 lg:border-l border-slate-200 dark:border-slate-800 lg:pl-8">
            <div v-for="fact in facts" :key="fact.label">
                <dt class="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                    <component :is="fact.icon" class="shrink-0" size="14" />
                    {{ fact.label }}
                </dt>
                <dd class="mt-0.5 text-base font-medium text-slate-900 dark:text-slate-100 tabular-nums whitespace-nowrap">{{ fact.value }}</dd>
            </div>
        </dl>

        <div class="story-actions flex flex-wrap items-center gap-1.5 md:gap-2">
            <PrimaryButton class="!shadow-none max-md:!py-3 max-md:!px-4" value="Czytaj" :href="props.href">
                <OpenBookIcon />
            </PrimaryButton>
            <!-- audioOnYouTube: przycisk otwiera YouTube w nowej karcie; bez tego odpala odtwarzacz na stronie. -->
            <SecondaryButton v-if="props.audio && props.audioOnYouTube" class="max-md:!py-3 max-md:!px-3" value="Słuchaj" :href="youTubeUrl(props.audio)" target="_blank" rel="noopener">
                <HeadphonesIcon />
            </SecondaryButton>
            <SecondaryButton v-else-if="props.audio" class="max-md:!py-3 max-md:!px-3" value="Słuchaj" @click="$emit('listen-to')">
                <HeadphonesIcon />
            </SecondaryButton>
            <div class="flex">
                <IconButton :href="props.epubHref" title="Pobierz ePub" aria-label="Pobierz ePub">
                    <DownloadIcon />
                </IconButton>
                <IconButton @click="$emit('share')" title="Udostępnij" aria-label="Udostępnij">
                    <ShareIcon />
                </IconButton>
            </div>
        </div>
    </article>
</template>

<style scoped>
/* Telefon: mała okładka obok tytułu, reszta pod spodem na całą szerokość. */
.story {
    display: grid;
    grid-template: "cover head" auto "body body" auto "facts facts" auto "actions actions" auto / 7rem minmax(0, 1fr);
    gap: 1.5rem 1.25rem;
}

.story-cover { grid-area: cover; }
.story-head { grid-area: head; }
.story-body { grid-area: body; }
.story-facts { grid-area: facts; }
.story-actions { grid-area: actions; }

/* Tablet: okładka przez całą wysokość, dane pod opisem. */
@media (min-width: 768px) {
    .story {
        grid-template: "cover head" auto "cover body" auto "cover facts" auto "cover actions" 1fr / 13rem minmax(0, 1fr);
        gap: 1.25rem 2.5rem;
    }

    .story-actions { align-self: start; }
}

/* Komputer: dane w osobnej kolumnie po prawej. */
@media (min-width: 1024px) {
    .story {
        grid-template: "cover head facts" auto "cover body facts" auto "cover actions facts" 1fr / 14rem minmax(0, 1fr) 12rem;
        column-gap: 3rem;
    }
}
</style>
