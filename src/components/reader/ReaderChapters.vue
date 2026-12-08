<script setup>
import { computed } from 'vue'
import { useTranslation } from '@/utils/useTranslation'
import Header3 from '../system/Header3.vue'
import CloseIcon from '../icons/CloseIcon.vue'
import IconButton from '../system/IconButton.vue'
import { storyUrl } from '@/lib/urls.js'

const props = defineProps([ 'visible', 'metadata', 'chapterNumber' ])

const t = useTranslation()

const chapterTitles = computed(() => {
	const titles = props.metadata.chapterTitles

	return Array
		.from({ length: props.metadata.chaptersCount })
		.map((_, index) => titles?.[index] ?? `${t("reader.epub-chapter")} ${index + 1}`)
})
</script>

<template>
	<div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300" v-bind:hidden="!props.visible">
		<div class="fixed inset-y-0 left-0 z-[250] w-80 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-500 ease-in-out border-r border-slate-100 dark:border-slate-800 translate-x-0">
			<div class="p-8 flex flex-col h-full">
				<div class="flex justify-between items-center mb-10">
					<Header3 class="mt-2" value="Spis treści" />
					<IconButton @click="$emit('hide-chapters')">
						<CloseIcon />
					</IconButton>
				</div>
				<div class="space-y-2 overflow-y-auto no-scrollbar flex-1">
					<a class="block w-full text-left p-4 rounded-[0.5rem] cursor-pointer transition-all group hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent" v-for="(chapterTitle, index) in chapterTitles" :key="index" :href="storyUrl(props.metadata.documentId, index + 1)" :class="[ (index + 1) === props.chapterNumber ? '!bg-blue-50 !dark:bg-blue-900/20 border !border-blue-100 !dark:border-blue-900/30' : '' ]">
						<div v-if="(index + 1) === props.chapterNumber" class="flex items-center gap-3">
							<span class="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
							<span class="text-base font-medium text-blue-600 dark:text-blue-400">{{ chapterTitle }}</span>
						</div>
						<div v-else class="flex items-center gap-3">
							<span class="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
							<span class="text-base font-medium text-slate-600 dark:text-slate-400">{{ chapterTitle }}</span>
						</div>
					</a>
				</div>
			</div>
		</div>
	</div>
</template>
