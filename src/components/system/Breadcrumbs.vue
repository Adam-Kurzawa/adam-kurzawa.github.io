<script setup>
import { computed } from 'vue';

const props = defineProps([ 'locations' ])

const head = computed(() => props.locations.slice(0, -1))
const last = computed(() => props.locations[props.locations.length - 1])
</script>

<template>
    <nav class="flex flex-wrap items-center gap-x-2 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-500 !p-0">
        <a class="py-2 whitespace-nowrap hover:text-blue-600 transition-colors" href="/">Strona główna</a>
        <template v-for="location in head">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right" aria-hidden="true">
                <path d="m9 18 6-6-6-6"></path>
            </svg>
            <a class="py-2 whitespace-nowrap hover:text-blue-600 transition-colors" :href="location.target">{{ location.name }}</a>
        </template>
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right" aria-hidden="true">
            <path d="m9 18 6-6-6-6"></path>
        </svg>
        <a class="py-2 whitespace-nowrap text-slate-900 dark:text-white" :href="last.target">{{ last.name }}</a>
    </nav>
</template>
