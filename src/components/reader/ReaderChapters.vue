<script setup>
import { computed, nextTick, ref, useTemplateRef } from 'vue'
import { onClickOutside, onKeyStroke } from '@vueuse/core'
import { useTranslation } from '@/utils/useTranslation'
import SecondaryButton from '../system/SecondaryButton.vue'
import ChaptersIcon from '../icons/ChaptersIcon.vue'
import ShortArrowRightIcon from '../icons/ShortArrowRightIcon.vue'
import { storyUrl } from '@/lib/urls.js'

// Przycisk „Rozdziały” z rozwijaną listą rozdziałów i czasem czytania każdego z nich.
const props = defineProps([ 'metadata', 'chapterNumber' ])

const CHARACTERS_PER_MINUTE = 1200

const t = useTranslation()

const root = useTemplateRef('root')
const panel = useTemplateRef('panel')
const isOpen = ref(false)

const hasTitles = computed(() => props.metadata.chapterTitles?.some(Boolean) ?? false)

const readingTime = (characters) => {
	const minutes = Math.round(characters / CHARACTERS_PER_MINUTE)
	return minutes < 1 ? '< 1 min' : `${minutes} min`
}

const chapters = computed(() => props.metadata.chaptersCharacters.map((characters, index) => ({
	number: index + 1,
	title: props.metadata.chapterTitles?.[index] ?? `${t('reader.epub-chapter')} ${index + 1}`,
	time: readingTime(characters),
	href: storyUrl(props.metadata.documentId, index + 1),
	isCurrent: index + 1 === props.chapterNumber
})))

const close = () => { isOpen.value = false }

const toggle = async () => {
	isOpen.value = !isOpen.value
	if (!isOpen.value) return

	// Przy długiej liście bieżący rozdział ma być od razu widoczny.
	await nextTick()
	const current = panel.value?.querySelector('[aria-current]')
	if (current) panel.value.scrollTop = current.offsetTop - (panel.value.clientHeight - current.offsetHeight) / 2
}

onClickOutside(root, close)

onKeyStroke('Escape', () => {
	if (!isOpen.value) return
	close()
	root.value?.querySelector('button')?.focus()
})
</script>

<template>
	<div ref="root" class="relative">
		<SecondaryButton :compact="true" value="Rozdziały" :aria-expanded="isOpen" aria-controls="reader-chapters" @click="toggle">
			<ChaptersIcon />
			<ShortArrowRightIcon size="14" class="order-last transition-transform" :class="isOpen ? '-rotate-90' : 'rotate-90'" />
		</SecondaryButton>
		<nav v-show="isOpen" id="reader-chapters" ref="panel" aria-label="Rozdziały" class="absolute z-10 left-0 top-full mt-2 w-72 max-h-[min(28rem,calc(100dvh-14rem))] overflow-y-auto [scrollbar-width:thin] p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[0.5rem] shadow-xl">
			<a v-for="chapter in chapters" :key="chapter.number" :href="chapter.href" :aria-current="chapter.isCurrent ? 'page' : undefined"
				class="flex items-baseline gap-3 px-3 py-2 rounded-[0.5rem] text-base transition-colors"
				:class="chapter.isCurrent
					? 'bg-blue-50 dark:bg-blue-900/20 font-medium text-blue-600 dark:text-blue-400'
					: 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'">
				<span v-if="hasTitles" class="w-4 shrink-0 text-right text-sm tabular-nums" :class="chapter.isCurrent ? '' : 'text-slate-400 dark:text-slate-500'">{{ chapter.number }}</span>
				<span class="flex-1">{{ chapter.title }}</span>
				<span class="shrink-0 text-sm font-normal tabular-nums" :class="chapter.isCurrent ? '' : 'text-slate-400 dark:text-slate-500'">{{ chapter.time }}</span>
			</a>
		</nav>
	</div>
</template>
