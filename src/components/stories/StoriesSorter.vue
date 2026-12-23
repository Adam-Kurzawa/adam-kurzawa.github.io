<script setup>
import SecondaryButton from '../system/SecondaryButton.vue';
import { BUTTON_SEGMENT } from '../system/buttons.js';

const props = defineProps([ 'selected' ])
const emit = defineEmits([ 'select' ])
</script>

<template>
    <div class="flex flex-row flex-nowrap items-center gap-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[0.5rem] p-1">
        <SecondaryButton @click="emit('select', 'ALPHABETICALLY')" value="Alfabetycznie" :active="props.selected === 'ALPHABETICALLY'" :class="{ [BUTTON_SEGMENT]: props.selected !== 'ALPHABETICALLY' }"></SecondaryButton>
        <SecondaryButton @click="emit('select', 'NEWEST_FIRST')" value="Najnowsze" :active="props.selected === 'NEWEST_FIRST'" :class="{ [BUTTON_SEGMENT]: props.selected !== 'NEWEST_FIRST' }"></SecondaryButton>
    </div>
</template>
