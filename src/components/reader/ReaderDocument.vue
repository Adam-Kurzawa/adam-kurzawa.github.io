<script setup>
import { computed } from 'vue'
import { useTranslation } from '@/utils/useTranslation'
import Header1 from '../system/Header1.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'

// Renderowany statycznie. Treść rozdziału przychodzi przez slot (HTML z markdownu).
// Krój i rozmiar czcionki ustawia wyspa Reader.vue na #reader-document.
const props = defineProps([ 'metadata', 'chapterNumber', 'showEnd' ])

const t = useTranslation()

const isLastPage = computed(() => props.showEnd !== false && props.chapterNumber === props.metadata.chaptersCount)

// Własny separator scen: grafika działa jak maska, więc przyjmuje kolor tekstu (także w trybie ciemnym).
const separatorStyle = computed(() => props.metadata.separator
	? { '--separator': `url("${useStaticAsset(props.metadata.separator)}")` }
	: {})
</script>

<template>
	<div class="py-8 px-5 md:py-10 md:px-15 rounded-[1rem] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 border-1">
		<div class="mb-12 md:mb-20 text-center space-y-5">
			<div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 !text-xs !font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mt-2 mb-4">
				<span>{{ Number(props.metadata.charactersCount).toLocaleString('pl-PL') }} {{ t("reader.signs") }}</span>
				<span class="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700"></span>
				<span>&copy; {{ props.metadata.publicationDate }}</span>
			</div>
			<Header1 class="!mt-10" :value="props.metadata.title" />
		</div>
		<div id="reader-document" class="text-left md:text-justify hyphens-auto" :class="{ 'custom-separator': props.metadata.separator }" style="font-size: 1.25rem; font-family: 'Times New Roman'" :style="separatorStyle">
			<div><slot></slot></div>
		</div>
		<Header1 v-if="isLastPage" class="w-full text-center !mt-10" :value="t('reader.theEnd')" />
	</div>
</template>

<style>
#reader-document > div > * {
	margin-bottom: 0.5rem;
}

/* Separator scen (--- w markdownie). Rozmiary w em, więc rośnie razem z czcionką czytnika. */
#reader-document > div > hr {
	height: auto;
	margin: 2rem 0;
	border: 0;
	overflow: visible;
	text-align: center;
	color: var(--color-slate-400);
}

#reader-document > div > hr::before {
	content: "* * *";
}

#reader-document.custom-separator > div > hr::before {
	content: "";
	display: block;
	height: 2em;
	background-color: currentColor;
	-webkit-mask: var(--separator) center / contain no-repeat;
	mask: var(--separator) center / contain no-repeat;
}

#reader-document > div > blockquote {
	border-left-width: 0.5rem;
	border-left-color: var(--color-slate-300);
	padding: 2rem;
	margin-left: 2rem;
}

#reader-document > div > pre {
	padding: 2rem;
	border-radius: 0.5rem;
	font-size: 80%;
}

#reader-document .image-row {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 1rem;
	margin: 2rem 0;
}

#reader-document .image-row img {
	max-height: 28rem;
	max-width: 100%;
	width: auto;
	object-fit: contain;
}

/* Diagramy mermaid zawsze na jasnym tle (motyw „neutral”), także w trybie ciemnym */
#reader-document .codex-diagram {
	overflow-x: auto;
	padding: 1.5rem;
	margin: 1.5rem 0;
	border-radius: 0.5rem;
	background-color: white;
	text-align: center;
}

#reader-document table {
	margin: 1rem 0;
}

.code-inline {
	background-color: var(--color-slate-200);
	border-radius: 0.5rem;
	padding: 0.10rem 0.25rem;
	font-size: 80%;
}
.dark #reader-document > div > hr {
	color: var(--color-slate-500);
}

.dark #reader-document > div > blockquote {
	border-left-color: var(--color-slate-700);
}

.dark .code-inline {
	background-color: var(--color-slate-800);
}
</style>
