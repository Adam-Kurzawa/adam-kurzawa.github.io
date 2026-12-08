<script setup>
import { computed } from 'vue';

// `compact`: na wąskich ekranach sam symbol (podpis trafia do title/aria-label).
// Z `href` renderuje się jako link (działa bez JS), bez niego jako przycisk.
const props = defineProps([ 'value', 'disabled', 'href', 'compact' ])
const disabled = computed(() => props.disabled ?? false)
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" :title="props.compact ? props.value : undefined" :aria-label="props.compact ? props.value : undefined" :disabled="props.href ? undefined : disabled" class="flex items-center cursor-pointer justify-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 !text-white rounded-[0.5rem] !text-xs !font-bold !uppercase tracking-wider transition-all shadow-lg shadow-blue-600/20 disabled:bg-blue-300">
        <slot></slot>
        <span v-if="props.value" :class="props.compact ? 'hidden md:inline' : ''">{{ props.value }}</span>
    </component>
</template>
