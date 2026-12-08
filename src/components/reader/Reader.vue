<script setup>
import { defineAsyncComponent, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { useToggle } from '@vueuse/core'
import { useCookies } from '@vueuse/integrations/useCookies'
import ReaderBar from './ReaderBar.vue'
// Komentarze ciągną Firebase i Altchę: ładujemy je dopiero przy pierwszym otwarciu.
const ReaderComments = defineAsyncComponent(() => import('./ReaderComments.vue'))
import ReaderChapters from './ReaderChapters.vue'
import { useFont } from '@/utils/useFont'
import { useGalleryStore } from '@/stores/gallery'
import { storyUrl } from '@/lib/urls.js'

// Wyspa czytnika: pasek, spis treści i komentarze. Sama treść rozdziału jest
// wyrenderowana statycznie w #reader-document (ReaderDocument.vue).
const props = defineProps([ 'metadata', 'chapterNumber', 'isEntryPage' ])

const cookies = useCookies()
const galleryStore = useGalleryStore()
const [ font, setFontFamily, setFontSize ] = useFont()
const [ areCommentsVisible, toggleCommentsVisibility ] = useToggle()
const commentsRequested = ref(false)
const showComments = () => { commentsRequested.value = true; toggleCommentsVisibility() }
const [ isChaptersMenuVisible, toggleChaptersMenuVisibility ] = useToggle()

const documentElement = () => document.getElementById('reader-document')

// Kliknięcie obrazka w treści otwiera galerię.
const onDocumentClick = (event) => {
	const img = event.target instanceof Element ? event.target.closest('img') : null
	if (img) galleryStore.open([ img.getAttribute('src') ])
}

onMounted(() => {
	// Wejście na /story/<id>/ z zapisaną zakładką w dalszym rozdziale: przejdź do niego.
	if (props.isEntryPage) {
		const bookmarked = parseInt(cookies.get(`${props.metadata.documentId}_chapter`) ?? '1')
		if (bookmarked > 1 && bookmarked <= props.metadata.chaptersCount) {
			window.location.replace(storyUrl(props.metadata.documentId, bookmarked))
			return
		}
	}

	documentElement()?.addEventListener('click', onDocumentClick)
	watchEffect(() => {
		const el = documentElement()
		if (!el) return
		el.style.fontSize = `${font.size.value}rem`
		el.style.fontFamily = font.family.value
	})
})

onUnmounted(() => documentElement()?.removeEventListener('click', onDocumentClick))
</script>

<template>
    <ReaderComments v-if="commentsRequested"
                    :visible="areCommentsVisible"
                    :metadata="props.metadata"
                    @close-comments="toggleCommentsVisibility"
    />
    <ReaderChapters :visible="isChaptersMenuVisible"
                    :metadata="props.metadata" 
                    :chapter-number="props.chapterNumber"
                    @hide-chapters="toggleChaptersMenuVisibility"
    />
    <ReaderBar :chapter-number="props.chapterNumber"
               :metadata="props.metadata"
               :font="font"
               @set-font-family="setFontFamily"
               @show-comments="showComments"
               @show-chapters="toggleChaptersMenuVisibility"
               @increase-font-size="() => setFontSize(font.size.value + 0.25)" 
               @default-font-size="() => setFontSize(1.25)"
               @decrease-font-size="() => setFontSize(font.size.value - 0.25)"
    />
</template>
