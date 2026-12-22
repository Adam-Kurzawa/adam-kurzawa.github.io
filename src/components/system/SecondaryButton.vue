<script setup>
// `compact`: na wąskich ekranach sam symbol (podpis trafia do title/aria-label).
// Z `href` renderuje się jako link (działa bez JS), bez niego jako przycisk.
// Jasnoniebieskie tło, żeby nie wyglądał na nieaktywny; wyszarzenie jest tylko dla `disabled`.
// `active` = zaznaczony (np. wybrana seria): ciemne tło i jasny tekst, także po najechaniu.
const props = defineProps([ 'value', 'href', 'active', 'compact' ])
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" :title="props.compact ? props.value : undefined" :aria-label="props.compact ? props.value : undefined"
        class="flex items-center cursor-pointer justify-center gap-2 px-4 py-2 rounded-[0.5rem] !text-xs !font-bold !uppercase tracking-wider transition-all border disabled:opacity-40 disabled:pointer-events-none"
        :class="props.active
            ? 'bg-slate-900 dark:bg-white hover:bg-slate-700 dark:hover:bg-slate-200 !text-white dark:!text-slate-950 border-slate-900 dark:border-white'
            : 'bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900 !text-slate-600 hover:!text-slate-900 dark:!text-slate-400 dark:hover:!text-white border-transparent'">
        <slot></slot>
        <span v-if="props.value" :class="props.compact ? 'hidden sm:inline' : ''">{{ props.value }}</span>
    </component>
</template>
