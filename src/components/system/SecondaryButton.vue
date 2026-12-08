<script setup>
// `compact`: na wąskich ekranach sam symbol (podpis trafia do title/aria-label).
// Z `href` renderuje się jako link (działa bez JS), bez niego jako przycisk.
// `active` = zaznaczony (np. wybrana seria): ciemne tło i jasny tekst, także po najechaniu.
const props = defineProps([ 'value', 'href', 'active', 'compact' ])
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" :title="props.compact ? props.value : undefined" :aria-label="props.compact ? props.value : undefined"
        class="flex items-center cursor-pointer justify-center gap-2 px-4 py-2 rounded-[0.5rem] !text-xs !font-bold !uppercase tracking-wider transition-all"
        :class="props.active
            ? 'bg-slate-900 dark:bg-white hover:bg-slate-700 dark:hover:bg-slate-200 !text-white dark:!text-slate-950 border border-slate-900 dark:border-white'
            : 'bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 !text-slate-600 hover:!text-slate-900 dark:!text-slate-400 dark:hover:!text-white'">
        <slot></slot>
        <span v-if="props.value" :class="props.compact ? 'hidden sm:inline' : ''">{{ props.value }}</span>
    </component>
</template>
