<script setup>
// Informacja, że funkcja jest chwilowo wyłączona (w stylu powiadomienia "Uwaga").
const props = defineProps([ 'value' ])
</script>

<template>
    <div role="status" class="flex items-center gap-3 px-4 py-3 rounded-[0.5rem] bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
        <p class="!m-0 text-sm leading-relaxed">{{ props.value }}</p>
    </div>
</template>
