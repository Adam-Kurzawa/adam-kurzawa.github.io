<script setup>
// Z `href` renderuje link (np. pobieranie pliku), bez niego przycisk.
const props = defineProps([ 'href' ])
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" :class="{ 'inline-block': props.href }" class="p-3 md:p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer">
        <slot></slot>
    </component>
</template>
