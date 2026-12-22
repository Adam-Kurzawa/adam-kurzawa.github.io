<script setup>
import SearchIcon from '../icons/SearchIcon.vue';
import CloseIcon from '../icons/CloseIcon.vue';

// Wyszukiwarka haseł, w ramce takiej jak przełącznik grupowania (WikiGrouping).
const model = defineModel({ default: '' })
</script>

<template>
    <label class="flex flex-row items-center gap-2 px-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[0.5rem] focus-within:border-blue-500 transition-colors">
        <SearchIcon />
        <input v-model="model" type="search" placeholder="Szukaj hasła..." aria-label="Szukaj hasła"
               class="w-full min-w-0 py-2 bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden" />
        <button v-if="model" type="button" class="cursor-pointer text-slate-400 hover:text-slate-900 dark:hover:text-white" aria-label="Wyczyść" @click="model = ''">
            <CloseIcon size="16" />
        </button>
    </label>
</template>
