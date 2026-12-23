<script setup>
import OpenBookIcon from '../icons/OpenBookIcon.vue'
import SecondaryButton from '../system/SecondaryButton.vue'

const props = defineProps([ 'title', 'img', 'description' ])
</script>

<template>
    <article class="anthology-story group">
        <!-- Okładka z poświatą jak na liście opowiadań (StoryThumbnail) -->
        <div class="anthology-cover relative self-start">
            <img class="absolute inset-0 w-full h-full translate-y-3 scale-95 blur-xl saturate-150 opacity-40 group-hover:opacity-80 transition-opacity duration-500" :src="props.img" alt="" aria-hidden="true" loading="lazy">
            <div class="relative aspect-[2/3] overflow-hidden rounded-[0.375rem] ring-1 ring-black/10 dark:ring-white/10">
                <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" :src="props.img" alt="" loading="lazy">
                <!-- Tylko przy dużej okładce (lg); na mniejszych przycisk się nie mieści -->
                <div class="absolute inset-0 hidden lg:flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                    <SecondaryButton class="whitespace-nowrap max-xl:!px-2 max-xl:!tracking-normal" value="Czytaj fragment">
                        <OpenBookIcon />
                    </SecondaryButton>
                </div>
            </div>
        </div>
        <h3 class="anthology-title text-2xl lg:text-xl font-['Playfair_Display'] font-bold leading-tight tracking-tight text-balance text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{{ props.title }}</h3>
        <p class="anthology-text text-sm leading-relaxed text-pretty text-slate-600 dark:text-slate-300">{{ props.description }}</p>
    </article>
</template>

<style scoped>
/* Telefon i tablet: okładka po lewej, tekst obok. */
.anthology-story {
    display: grid;
    grid-template: "cover title" auto "cover text" 1fr / 7rem minmax(0, 1fr);
    gap: 0.5rem 1.25rem;
}

.anthology-cover { grid-area: cover; }
.anthology-title { grid-area: title; }
.anthology-text { grid-area: text; }

@media (min-width: 768px) {
    .anthology-story { grid-template-columns: 9rem minmax(0, 1fr); }
}

/* Komputer: okładka nad tekstem. Subgrid wyrównuje tytuły i opisy w całym rzędzie,
   także gdy któryś tytuł zajmuje dwie linie. */
@media (min-width: 1024px) {
    .anthology-story {
        grid-row: span 3;
        grid-template: subgrid / minmax(0, 1fr);
        row-gap: inherit;
    }

    .anthology-cover { grid-area: 1 / 1; margin-bottom: 0.75rem; }
    /* Odstęp między rzędami (po 5 kart) tutaj, bo odstęp siatki trafiłby też między tytuł a opis. */
    .anthology-story:nth-child(n + 6) .anthology-cover { margin-top: 3rem; }
    .anthology-title { grid-area: 2 / 1; }
    .anthology-text { grid-area: 3 / 1; }
}
</style>
