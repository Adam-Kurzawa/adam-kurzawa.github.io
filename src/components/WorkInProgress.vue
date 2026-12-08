<script setup>
import { useTranslation } from '@/utils/useTranslation'
import { useStaticAsset } from '@/utils/useStaticAsset';

const t = useTranslation()
</script>

<template>
	<main class="flex flex-col items-center gap-8 pt-48 pb-20">
		<img :src="useStaticAsset('roadblock.png')" :style="{ height: '15rem' }" />
		<p class="text-2xl font-serif text-slate-900 dark:text-white">{{ t('work-in-progress') }}</p>
	</main>
</template>
