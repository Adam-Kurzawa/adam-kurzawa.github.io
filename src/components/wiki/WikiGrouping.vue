<script setup>
import SecondaryButton from '../system/SecondaryButton.vue';

// Przełącznik grupowania haseł, w stylu StoriesSorter.
const props = defineProps([ 'selected' ])
const emit = defineEmits([ 'select' ])

const options = [
    { value: 'LETTER', label: 'Alfabetycznie' },
    { value: 'CATEGORY', label: 'Kategoriami' }
]
</script>

<template>
    <div class="flex flex-row flex-nowrap items-center gap-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[0.5rem] p-1">
        <SecondaryButton v-for="option in options" :key="option.value" @click="emit('select', option.value)" :value="option.label" :active="props.selected === option.value" :class="{ '!bg-slate-200 hover:!bg-slate-300 dark:!bg-slate-800 dark:hover:!bg-slate-700': props.selected !== option.value }"></SecondaryButton>
    </div>
</template>
