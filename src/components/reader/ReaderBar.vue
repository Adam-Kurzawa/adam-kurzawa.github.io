<script setup>
import { defineAsyncComponent, onMounted, ref } from 'vue'
import { EpubService } from '@/utils/EpubService.js'
import { useTranslation } from '@/utils/useTranslation'
import { useUrl } from '@/utils/useUrl'
// Okno Kindle ciągnie Altchę: ładujemy je dopiero przy pierwszym otwarciu.
const SendToKindle = defineAsyncComponent(() => import('./SendToKindle.vue'))
import { useCookies } from '@vueuse/integrations/useCookies'
import SecondaryButton from '../system/SecondaryButton.vue'
import ChaptersIcon from '../icons/ChaptersIcon.vue'
import CommentIcon from '../icons/CommentIcon.vue'
import DownloadIcon from '../icons/DownloadIcon.vue'
import SendIcon from '../icons/SendIcon.vue'
import ShareIcon from '../icons/ShareIcon.vue'
import IconButton from '../system/IconButton.vue'
import BookmarkIcon from '../icons/BookmarkIcon.vue'
import { useNotificationStore } from '@/stores/notification'
import { useToggle } from '@vueuse/core'

const props = defineProps([ 'font', 'metadata', 'chapterNumber' ])

const scrollCookieName = encodeURIComponent(`${props.metadata.documentId}_scroll`)
const chapterCookieName = encodeURIComponent(`${props.metadata.documentId}_chapter`)
// Ścieżka "/", żeby zakładka była widoczna z każdego rozdziału (każdy to osobny URL).
const cookieOptions = { path: '/' }

const t = useTranslation()
const url = useUrl()
const cookies = useCookies([ scrollCookieName, chapterCookieName ])
const notificationStore = useNotificationStore()

const isBookmarked = ref()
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

const saveAsEpub = () => EpubService
	.saveAsEpub(props.metadata, t("reader.epub-chapter"), 'pl')
	.catch(() => notificationStore.error('Nie udało się wygenerować pliku ePub'))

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
	<div class="flex fixed justify-center bg-white dark:bg-slate-900 py-8 top-[6rem] w-full gap-8 left-0 z-50 shadow-lg">
		<div class="flex items-center gap-2">
			<SecondaryButton value="Rozdziały" @click="$emit('show-chapters')">
				<ChaptersIcon />
			</SecondaryButton>
			<SecondaryButton :value="t('reader.comments.header')" @click="$emit('show-comments')" >
				<CommentIcon />
			</SecondaryButton>
			<IconButton @click="bookmarkProgress" :class="[ isBookmarked ? '!text-blue-900' : '!text-slate-600 dark:!text-slate-400' ]">
				<BookmarkIcon />
			</IconButton>
		</div>
		<div class="lg:flex items-center gap-1 px-4 border-l border-r border-slate-100 dark:border-slate-800 h-8 mx-4">
			<SecondaryButton :value="t('send-to-kindle.button')" @click="toogleKindleModalVisibility">
				<SendIcon />
			</SecondaryButton>
			<IconButton @click="saveAsEpub" class="!text-slate-600 dark:!text-slate-400">
				<DownloadIcon />
			</IconButton>
			<IconButton @click="share" class="!text-slate-600 dark:!text-slate-400">
				<ShareIcon />
			</IconButton>
		</div>
		<div class="flex items-center gap-2">
			<select :value="props.font.family.value" @change="(event) => $emit('set-font-family', event.target.value)" class="flex items-center justify-between w-[11rem] px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-[0.5rem] !text-sm text-semibold text-slate-400 transition-all">
				<option value="Times New Roman" :style="{ fontFamily: 'Times New Roman' }">Times New Roman</option>
				<option value="Georgia" :style="{ fontFamily: 'Georgia' }">Georgia</option>
				<option value="Arial" :style="{ fontFamily: 'Arial' }">Arial</option>
				<option value="Verdana" :style="{ fontFamily: 'Verdana' }">Verdana</option>
				<option value="Segoe UI" :style="{ fontFamily: 'Segoe UI' }">Segoe UI</option>
			</select>
			<div class="flex flex-row">
				<SecondaryButton class="rounded-br-none rounded-tr-none" value="+" @click="$emit('increase-font-size')" />
				<SecondaryButton class="rounded-bl-none rounded-tl-none border-l-0" value="-" @click="$emit('decrease-font-size')" :disabled="props.font.size.value <= 0.25" />
			</div>
		</div>
	</div>
</template>
