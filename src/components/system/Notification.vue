<script setup>
import { computed } from 'vue'
import { NOTIFICATION_DURATION } from '@/stores/notification'

// Jedno powiadomienie: karta w stylu strony, ikona w kolorowym kafelku, nagłówek wersalikami
// i pasek odliczający czas do zniknięcia.
const props = defineProps({
	type: { type: String, default: 'info' },
	value: String
})
defineEmits([ 'close' ])

const variants = {
	success: { label: 'Gotowe', tile: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400', bar: 'bg-emerald-500' },
	info: { label: 'Informacja', tile: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400', bar: 'bg-blue-600' },
	warning: { label: 'Uwaga', tile: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400', bar: 'bg-amber-500' },
	error: { label: 'Błąd', tile: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400', bar: 'bg-rose-600' }
}
const variant = computed(() => variants[props.type] ?? variants.info)
</script>

<template>
	<div :role="props.type === 'error' || props.type === 'warning' ? 'alert' : 'status'"
		class="pointer-events-auto relative w-full sm:w-[22rem] overflow-hidden rounded-[1rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/40">
		<div class="flex items-start gap-4 p-4 pr-3">
			<div class="flex-shrink-0 w-10 h-10 rounded-[0.5rem] flex items-center justify-center" :class="variant.tile">
				<svg v-if="props.type === 'success'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
				<svg v-else-if="props.type === 'warning'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
				<svg v-else-if="props.type === 'error'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
				<svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
			</div>
			<div class="flex-1 min-w-0 pt-0.5">
				<p class="!m-0 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{{ variant.label }}</p>
				<p class="!m-0 mt-1 text-sm font-medium text-slate-900 dark:text-white leading-snug">{{ props.value }}</p>
			</div>
			<button type="button" @click="$emit('close')" aria-label="Zamknij powiadomienie" title="Zamknij"
				class="flex-shrink-0 w-8 h-8 -mt-1 rounded-full flex items-center justify-center cursor-pointer text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition-colors">
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
			</button>
		</div>
		<div class="absolute left-0 bottom-0 h-0.5 w-full origin-left countdown" :class="variant.bar" :style="{ animationDuration: `${NOTIFICATION_DURATION}ms` }"></div>
	</div>
</template>

<style scoped>
.countdown {
	animation-name: countdown;
	animation-timing-function: linear;
	animation-fill-mode: forwards;
}

@keyframes countdown {
	from { transform: scaleX(1); }
	to { transform: scaleX(0); }
}

@media (prefers-reduced-motion: reduce) {
	.countdown {
		animation: none;
	}
}
</style>
