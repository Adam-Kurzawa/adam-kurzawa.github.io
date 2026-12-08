<script setup>
// Z `href` renderuje się jako link (działa bez JS), bez niego jako przycisk.
const props = defineProps([ 'value', 'href' ])
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" class="flex items-center cursor-pointer justify-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-900 hover:!text-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-[0.5rem] !text-xs !font-bold !uppercase tracking-wider !text-slate-600 dark:text-slate-400 transition-all">
        <slot></slot>
        <span class="hidden sm:inline">{{ props.value }}</span>
    </component>
</template>
