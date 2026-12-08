<script setup>
import { computed } from 'vue';

// Z `href` renderuje się jako link (działa bez JS), bez niego jako przycisk.
const props = defineProps([ 'value', 'disabled', 'href' ])
const disabled = computed(() => props.disabled ?? false)
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" :disabled="props.href ? undefined : disabled" class="flex items-center cursor-pointer justify-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 !text-white rounded-[0.5rem] !text-xs !font-bold !uppercase tracking-wider transition-all shadow-lg shadow-blue-600/20 disabled:bg-blue-300">
        <slot></slot>
        <span class="hidden md:inline">{{ props.value }}</span>
    </component>
</template>
