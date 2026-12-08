<script setup>
import { computed } from 'vue'
import { useTranslation } from '@/utils/useTranslation'
import Header1 from '../system/Header1.vue'

// Renderowany statycznie. Treść rozdziału przychodzi przez slot (HTML z markdownu).
// Krój i rozmiar czcionki ustawia wyspa Reader.vue na #reader-document.
const props = defineProps([ 'metadata', 'chapterNumber', 'showEnd' ])

const t = useTranslation()

const isLastPage = computed(() => props.showEnd !== false && props.chapterNumber === props.metadata.chaptersCount)
</script>

<template>
	<div class="py-10 px-15 rounded-[1rem] bg-white border-slate-200 border-1">
		<div class="mb-20 text-center space-y-5">
			<div class="flex items-center justify-center gap-4 !text-xs !font-semibold text-slate-300 uppercase tracking-[0.2em] mt-2 mb-4">
				<span>{{ Number(props.metadata.charactersCount).toLocaleString('pl-PL') }} {{ t("reader.signs") }}</span>
				<span class="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
				<span>&copy; {{ props.metadata.publicationDate }}</span>
			</div>
			<Header1 class="!mt-10" :value="props.metadata.title" />
		</div>
		<div id="reader-document" class="text-justify" style="font-size: 1.25rem; font-family: 'Times New Roman'">
			<div><slot></slot></div>
		</div>
		<Header1 v-if="isLastPage" class="w-full text-center !mt-10" :value="t('reader.theEnd')" />
	</div>
</template>

<style>
#reader-document > div > * {
	margin-bottom: 0.5rem;
}

#reader-document > div > blockquote {
	border-left-width: 0.5rem;
	border-left-color: lightgrey;
	padding: 2rem;
	margin-left: 2rem;
}

#reader-document > div > pre {
	padding: 2rem;
	border-radius: 0.5rem;
	font-size: 80%;
}

.code-inline {
	background-color: lightgrey;
	border-radius: 0.5rem;
	padding: 0.10rem 0.25rem;
	font-size: 80%;
}
</style>
