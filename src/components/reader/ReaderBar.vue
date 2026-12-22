<script setup>
import { computed, defineAsyncComponent, onMounted, ref } from 'vue'
import { epubUrl } from '@/lib/urls.js'
import { useTranslation } from '@/utils/useTranslation'
import { useUrl } from '@/utils/useUrl'
// Okno Kindle ciągnie Altchę: ładujemy je dopiero przy pierwszym otwarciu.
const SendToKindle = defineAsyncComponent(() => import('./SendToKindle.vue'))
import { useCookies } from '@vueuse/integrations/useCookies'
import SecondaryButton from '../system/SecondaryButton.vue'
import ReaderChapters from './ReaderChapters.vue'
import CommentIcon from '../icons/CommentIcon.vue'
import DownloadIcon from '../icons/DownloadIcon.vue'
import SendIcon from '../icons/SendIcon.vue'
import ShareIcon from '../icons/ShareIcon.vue'
import ShortArrowRightIcon from '../icons/ShortArrowRightIcon.vue'
import IconButton from '../system/IconButton.vue'
import BookmarkIcon from '../icons/BookmarkIcon.vue'
import { useNotificationStore } from '@/stores/notification'
import { useToggle } from '@vueuse/core'

const props = defineProps([ 'font', 'metadata', 'chapterNumber' ])

const scrollCookieName = encodeURIComponent(`${props.metadata.documentId}_scroll`)
const chapterCookieName = encodeURIComponent(`${props.metadata.documentId}_chapter`)
// Ścieżka "/", żeby zakładka była widoczna z każdego rozdziału (każdy to osobny URL).
// Ważna rok; bez maxAge przeglądarka kasuje ją po zamknięciu.
const cookieOptions = { path: '/', maxAge: 60 * 60 * 24 * 365 }

const t = useTranslation()
const url = useUrl()
const cookies = useCookies([ scrollCookieName, chapterCookieName ])
const notificationStore = useNotificationStore()

const isBookmarked = ref()
const bookmarkLabel = computed(() => isBookmarked.value ? 'Usuń zakładkę' : 'Zapamiętaj miejsce')
const [ kindleModalOpen, toogleKindleModalVisibility ] = useToggle()

const pageHeight = () => document.documentElement.scrollHeight

const bookmarkProgress = () => {
	if(isBookmarked.value) {
		cookies.remove(scrollCookieName, cookieOptions)
		cookies.remove(chapterCookieName, cookieOptions)
		isBookmarked.value = false
		notificationStore.info('Usunięto zakładkę')
	} else {
		const progress = window.scrollY / pageHeight()
	
		notificationStore.success('Zapisano zakładkę')

		cookies.set(scrollCookieName, progress, cookieOptions)
		cookies.set(chapterCookieName, props.chapterNumber, cookieOptions)
		isBookmarked.value = true
	}
}

onMounted(() => {
	const cookieValue = cookies.get(scrollCookieName)
	const chapterCookie = parseInt(cookies.get(chapterCookieName) ?? '-1')
	isBookmarked.value = cookieValue !== undefined && cookieValue !== null

	if(chapterCookie === props.chapterNumber) {
		const progress = parseFloat(cookieValue ?? '0')
		const scrollY = Math.min(pageHeight() - window.innerHeight, pageHeight() * progress)
		window.scroll(window.scrollX, scrollY)
		notificationStore.info('Przywrócono postęp czytania')
	}
})

const epubHref = epubUrl(props.metadata.documentId)

const share = () => {
	navigator.share({
		url: url.value,
		title: props.metadata.title,
		text: 'Alternata - personal blog by Adam Kurzawa'
	})
}
</script>

<template>
	<SendToKindle v-if="kindleModalOpen" :metadata="props.metadata" :visible="kindleModalOpen" @hide="toogleKindleModalVisibility" />
	<div class="flex flex-wrap fixed justify-center items-center bg-white dark:bg-slate-900 py-3 lg:py-8 top-20 lg:top-[6rem] w-full gap-x-2 gap-y-3 lg:gap-8 left-0 z-40 shadow-lg">
		<div class="flex items-center gap-2">
			<ReaderChapters :metadata="props.metadata" :chapter-number="props.chapterNumber" />
			<SecondaryButton :compact="true" :value="t('reader.comments.header')" @click="$emit('show-comments')" >
				<CommentIcon />
			</SecondaryButton>
			<IconButton @click="bookmarkProgress" :title="bookmarkLabel" :aria-label="bookmarkLabel" :class="[ isBookmarked ? '!text-blue-600 dark:!text-blue-400' : '!text-slate-600 dark:!text-slate-400' ]">
				<BookmarkIcon :filled="isBookmarked" />
			</IconButton>
		</div>
		<div class="flex items-center gap-1 px-2 lg:px-4 border-l border-r border-slate-100 dark:border-slate-800 h-8 lg:mx-4">
			<SecondaryButton :compact="true" :value="t('send-to-kindle.button')" @click="toogleKindleModalVisibility()">
				<SendIcon />
			</SecondaryButton>
			<IconButton :href="epubHref" title="Pobierz ePub" aria-label="Pobierz ePub" class="!text-slate-600 dark:!text-slate-400">
				<DownloadIcon />
			</IconButton>
			<IconButton @click="share" title="Udostępnij" aria-label="Udostępnij" class="!text-slate-600 dark:!text-slate-400">
				<ShareIcon />
			</IconButton>
		</div>
		<div class="flex items-center gap-2">
			<!-- Wygląd jak SecondaryButton; systemowa strzałka zastąpiona ikoną. Fokus z klawiatury widać po niebieskiej ramce. -->
			<div class="relative">
				<select :value="props.font.family.value" @change="(event) => $emit('set-font-family', event.target.value)" aria-label="Krój czcionki" class="peer appearance-none outline-none cursor-pointer w-[11.5rem] lg:w-[11rem] pl-4 pr-9 py-2 rounded-[0.5rem] !text-xs !font-bold uppercase tracking-wider transition-all border border-transparent bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900 focus-visible:border-blue-600 dark:focus-visible:border-blue-400 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
					<option class="normal-case font-normal" value="Times New Roman" :style="{ fontFamily: 'Times New Roman' }">Times New Roman</option>
					<option class="normal-case font-normal" value="Georgia" :style="{ fontFamily: 'Georgia' }">Georgia</option>
					<option class="normal-case font-normal" value="Arial" :style="{ fontFamily: 'Arial' }">Arial</option>
					<option class="normal-case font-normal" value="Verdana" :style="{ fontFamily: 'Verdana' }">Verdana</option>
					<option class="normal-case font-normal" value="Segoe UI" :style="{ fontFamily: 'Segoe UI' }">Segoe UI</option>
				</select>
				<ShortArrowRightIcon size="14" class="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none text-slate-600 dark:text-slate-400 peer-hover:text-slate-900 dark:peer-hover:text-white" />
			</div>
			<div class="flex flex-row">
				<SecondaryButton class="rounded-br-none rounded-tr-none !border-r-blue-200 dark:!border-r-blue-800" value="+" @click="$emit('increase-font-size')" />
				<SecondaryButton class="rounded-bl-none rounded-tl-none border-l-0" value="-" @click="$emit('decrease-font-size')" :disabled="props.font.size.value <= 0.25" />
			</div>
		</div>
	</div>
</template>
