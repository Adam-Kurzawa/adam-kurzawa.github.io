<script setup>
import SecondaryButton from '../system/SecondaryButton.vue';

const props = defineProps([ 'selected' ])
const emit = defineEmits([ 'select' ])
</script>

<template>
    <div class="flex flex-row flex-nowrap items-center gap-1 bg-slate-50 border border-slate-200 rounded-[0.5rem] p-1">
        <SecondaryButton @click="emit('select', 'ALPHABETICALLY')" value="Alfabetycznie" :class="[ props.selected === 'ALPHABETICALLY' ? '!bg-slate-700 !text-white hover:!text-white' : '!bg-slate-200 hover:!bg-slate-300' ]"></SecondaryButton>
        <SecondaryButton @click="emit('select', 'NEWEST_FIRST')" value="Najnowsze" :class="[ props.selected === 'NEWEST_FIRST' ? '!bg-slate-700 !text-white hover:!text-white' : '!bg-slate-200 hover:!bg-slate-300' ]"></SecondaryButton>
    </div>
</template>
