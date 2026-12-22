<script setup>
import { computed } from 'vue'
import { useTranslation } from '@/utils/useTranslation'
import SecondaryButton from '../system/SecondaryButton.vue'
import ShortArrowLeftIcon from '../icons/ShortArrowLeftIcon.vue'
import PrimaryButton from '../system/PrimaryButton.vue'
import ShortArrowRightIcon from '../icons/ShortArrowRightIcon.vue'
import { storyUrl } from '@/lib/urls.js'

// Renderowany statycznie: nawigacja między rozdziałami to zwykłe linki.
const props = defineProps([ 'metadata', 'chapterNumber' ])

const t = useTranslation()

const previousPageUrl = computed(() => storyUrl(props.metadata.documentId, props.chapterNumber - 1))
const previousPageEnabled = computed(() => props.chapterNumber !== 1)

const nextPageUrl = computed(() => storyUrl(props.metadata.documentId, props.chapterNumber + 1))
const nextPageEnabled = computed(() => props.chapterNumber !== props.metadata.chaptersCount)

const hasMultiplePages = computed(() => props.metadata.chaptersCount > 1)
</script>

<template>
	<div class="flex-grow items-center max-w-[1200px] mx-auto py-8 lg:py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
		<div class="flex justify-between gap-2 md:px-10 mb-6 md:mb-10" v-if="hasMultiplePages">
      <SecondaryButton v-if="previousPageEnabled" :href="previousPageUrl" :value="`${t('reader.epub-chapter')} ${props.chapterNumber - 1}`" class="border-none !bg-transparent hover:!text-blue-600 dark:hover:!text-blue-400">
        <ShortArrowLeftIcon />
      </SecondaryButton>
      <SecondaryButton v-else href="/stories/" value="Powrót do listy" class="border-none !bg-transparent hover:!text-blue-600 dark:hover:!text-blue-400">
        <ShortArrowLeftIcon />
      </SecondaryButton>
      <PrimaryButton v-if="nextPageEnabled" :href="nextPageUrl" :value="`${t('reader.epub-chapter')} ${props.chapterNumber + 1}`" class="flex-row-reverse">
        <ShortArrowRightIcon />
      </PrimaryButton>
			<div v-else></div>
		</div>
		<slot></slot>
		<div class="flex justify-between gap-2 md:px-10 mt-6 md:mt-10" v-if="hasMultiplePages">
      <SecondaryButton v-if="previousPageEnabled" :href="previousPageUrl" :value="`${t('reader.epub-chapter')} ${props.chapterNumber - 1}`" class="border-none !bg-transparent hover:!text-blue-600 dark:hover:!text-blue-400">
        <ShortArrowLeftIcon />
      </SecondaryButton>
      <SecondaryButton v-else href="/stories/" value="Powrót do listy" class="border-none !bg-transparent hover:!text-blue-600 dark:hover:!text-blue-400">
        <ShortArrowLeftIcon />
      </SecondaryButton>
      <PrimaryButton v-if="nextPageEnabled" :href="nextPageUrl" :value="`${t('reader.epub-chapter')} ${props.chapterNumber + 1}`" class="flex-row-reverse">
        <ShortArrowRightIcon />
      </PrimaryButton>
			<div v-else></div>
		</div>
	</div>
</template>

<style scoped>
.white-panel {
	transition: padding 0.5s ease, background 0.5s ease;
	margin-bottom: 4rem;
	margin-left: 15%;
	margin-right: 15%;
	padding-left: 6rem;
	padding-right: 6rem;
	padding-top: 2rem;
	padding-bottom: 2rem;
	border-width: 1px;
	border-style: solid;
	margin-top: 1rem;
	max-width: 100%;
}

.arrow {
  font-size: 1.25rem;
  transition: color 0.5s ease;
}

.navigable {
  cursor: pointer;
}

.gapped {
  gap: 0.5rem;
}

.scene-and-title {
  display: flex;
  flex-direction: column;
}

.bottom-chapter-pager {
  margin-top: 2rem;
  display: grid;
  grid-template-columns: minmax(0, 50%) minmax(0, 50%);
}

.chapter-pager {
  display: grid;
  grid-template-columns: minmax(0, 33%) minmax(0, 34%) minmax(0, 33%);
  margin-bottom: 1.5rem;
}

.prev-chapter {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  align-items: center;
}

.next-chapter {
  display: flex;
  flex-direction: row-reverse;
  gap: 1rem;
  align-items: center;
}

.page-buttons {
  margin-top: 2rem;
  display: grid !important;
  grid-template-columns: 50% 50% !important;
  width: 100% !important;
}

.title {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  font-size: 2rem;
  text-align: center;
  margin-top: 1rem;
  margin-bottom: 1rem;
}

.stats {
  display: block;
  width: 100%;
  text-align: center;
}

.next-scene {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  font-size: 1rem;
  text-align: right;
}

.prev-scene {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  font-size: 1rem;
}

.scene {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  text-align: center;
  font-size: 1.25rem;
}

.next-chapterTitle {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  font-size: 1rem;
  text-align: right;
}

.prev-chapterTitle {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  font-size: 1rem;
}

.chapterTitle {
  transition: color 1s ease;
  font-family: "Yeseva One", serif;
  text-align: center;
  font-size: 1.25rem;
}

.paragraphs {
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  gap: 0.5rem;
}

@media screen and (max-width: 1600px) {
  .white-panel {
    padding-left: 4rem;
    padding-right: 4rem;
  }
}

@media screen and (max-width: 1280px) {
  .white-panel {
    padding-left: 2rem;
    padding-right: 2rem;
    margin-left: 8%;
    margin-right: 8%;
  }
}

@media screen and (max-width: 1024px) {
  .white-panel {
    border-radius: 0;
    border-left: none;
    border-right: none;
    padding-top: 6rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin-left: 0%;
    margin-right: 0%;
  }
}

@media screen and (max-width: 700px) {
  .white-panel {
    padding-top: 9rem;
  }
}
</style>
