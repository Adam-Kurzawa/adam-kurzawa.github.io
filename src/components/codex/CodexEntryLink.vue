<script setup>
// Karta hasła kodeksu: kategoria (np. „Postać”) nad tytułem, w kolorze podkreślenia nagłówków.
const props = defineProps([ 'title', 'kind', 'href' ])
</script>

<template>
	<a :href="props.href" class="block rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 transition-colors hover:border-blue-600/40 dark:hover:bg-slate-900">
		<p v-if="props.kind" class="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-500 mb-2">{{ props.kind }}</p>
		<p class="font-['Playfair_Display'] font-bold tracking-tight text-xl text-slate-900 dark:text-white">{{ props.title }}</p>
	</a>
</template>
