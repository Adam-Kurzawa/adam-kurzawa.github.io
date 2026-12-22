<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useGalleryStore } from '@/stores/gallery'

// Wyspa hasła kodeksu. Treść jest wyrenderowana statycznie w #reader-document (ReaderDocument.vue):
// tutaj kliknięcie grafiki otwiera galerię, a bloki ```mermaid zamieniają się w diagramy.
const galleryStore = useGalleryStore()

const documentElement = () => document.getElementById('reader-document')

// Galeria ze wszystkimi grafikami hasła, zaczynając od klikniętej.
const onDocumentClick = (event) => {
	const img = event.target instanceof Element ? event.target.closest('img') : null
	if (!img) return
	const images = [ ...documentElement().querySelectorAll('img') ].map(i => i.getAttribute('src'))
	const index = images.indexOf(img.getAttribute('src'))
	galleryStore.open([ ...images.slice(index), ...images.slice(0, index) ])
}

async function renderDiagrams() {
	const blocks = [ ...documentElement().querySelectorAll('pre:has(> code.language-mermaid), pre[data-language="mermaid"]') ]
	if (!blocks.length) return

	// Mermaid jest duży: pobieramy go tylko na stronach z diagramami.
	const { default: mermaid } = await import('mermaid')
	// useMaxWidth: false — szeroki diagram zostaje czytelny i przewija się w poziomie zamiast maleć.
	mermaid.initialize({ startOnLoad: false, theme: 'neutral', fontFamily: 'Inter, sans-serif', flowchart: { useMaxWidth: false } })

	const nodes = blocks.map(pre => {
		const diagram = document.createElement('div')
		diagram.className = 'mermaid codex-diagram'
		diagram.textContent = pre.textContent
		pre.replaceWith(diagram)
		return diagram
	})
	await mermaid.run({ nodes })
}

onMounted(() => {
	documentElement()?.addEventListener('click', onDocumentClick)
	renderDiagrams()
})

onUnmounted(() => documentElement()?.removeEventListener('click', onDocumentClick))
</script>

<template></template>
