<script setup>
import FilterIcon from '../icons/FilterIcon.vue';
import SecondaryButton from '../system/SecondaryButton.vue';
import IconButton from '../system/IconButton.vue';
import CloseIcon from '../icons/CloseIcon.vue';
import { computed } from 'vue';

const props = defineProps([ 'selectedSeries', 'series' ])
const emit = defineEmits([ 'select' ])

const sortedSeries = computed(() => props.series.toSorted())
</script>

<template>
    <div class="flex flex-row items-center gap-3 md:gap-6 py-2 md:py-4">
        <FilterIcon />
        <IconButton v-if="props.selectedSeries" @click="emit('select', null)">
            <CloseIcon />
        </IconButton>
        <div class="flex items-center gap-2 no-scrollbar flex-wrap">
            <SecondaryButton 
                v-for="series in sortedSeries"
                :key="series"
                :value="series"
                :active="series === props.selectedSeries"
                @click="emit('select', series)"
            ></SecondaryButton>
        </div>
    </div>
</template>
