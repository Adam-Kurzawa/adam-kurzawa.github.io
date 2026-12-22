<script setup>
import { computed, onMounted, ref } from 'vue'
import { useCookies } from '@vueuse/integrations/useCookies'
import LazyStoryThumbnail from '../thumbnails/LazyStoryThumbnail.vue'
import StoriesFilters from './StoriesFilters.vue'
import StoriesSorter from './StoriesSorter.vue'
import { storiesUrl } from '@/lib/urls.js'

// Wyspa: pełna lista jest w HTML-u od razu (SEO), filtr i sortowanie działają po hydratacji.
const props = defineProps([ 'stories' ])

const cookies = useCookies()

// Stan z URL-a i ciasteczka czytamy dopiero po montażu, żeby HTML z buildu zgadzał się z hydratacją.
const selectedSeries = ref(null)
const sorting = ref('ALPHABETICALLY')

onMounted(() => {
	selectedSeries.value = new URLSearchParams(window.location.search).get('series')
	sorting.value = cookies.get('sorting') ?? 'ALPHABETICALLY'
})

const sortByTitle = (a, b) => a.title.localeCompare(b.title, 'pl')
const sortByDate = (a, b) => {
	const result = Number(b.publicationDate.slice(-4)) - Number(a.publicationDate.slice(-4))
	return result === 0 ? sortByTitle(a, b) : result
}

const visibleStories = computed(() => {
	const sorter = sorting.value === 'NEWEST_FIRST' ? sortByDate : sortByTitle
	const filtered = selectedSeries.value
		? props.stories.filter(story => story.series === selectedSeries.value)
		: props.stories
	return filtered.toSorted(sorter)
})

const series = computed(() => [ ...new Set(props.stories.map(story => story.series).filter(Boolean)) ])

const selectSeries = (value) => {
	selectedSeries.value = value
	window.history.replaceState(null, '', storiesUrl(value))
}

const selectSorting = (value) => {
	sorting.value = value
	cookies.set('sorting', value, { path: '/' })
}
</script>

<template>
	<div class="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
		<StoriesFilters :series="series" :selected-series="selectedSeries" class="flex-1 min-w-0" @select="selectSeries" />
		<StoriesSorter class="self-start md:self-auto" :selected="sorting" @select="selectSorting" />
	</div>
	<div class="divide-y divide-slate-200 dark:divide-slate-800 [&>*]:py-10 md:[&>*]:py-14 [&>*:first-child]:!pt-8">
		<LazyStoryThumbnail v-for="story in visibleStories" :key="story.documentId" :metadata="story" />
	</div>
</template>
