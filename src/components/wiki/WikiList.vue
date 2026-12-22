<script setup>
import { computed, onMounted, ref } from 'vue';
import { useCookies } from '@vueuse/integrations/useCookies';
import WikiLetterSection from './WikiLetterSection.vue';
import WikiGrouping from './WikiGrouping.vue';
import WikiSearch from './WikiSearch.vue';

// Wyspa: spis pogrupowany po pierwszej literze jest w HTML-u od razu (SEO),
// wyszukiwanie i grupowanie po kategorii działają po hydratacji. Hasła przychodzą posortowane po tytule.
const props = defineProps([ 'entries', 'universum' ])

const cookies = useCookies()

// Ciasteczko czytamy dopiero po montażu, żeby HTML z buildu zgadzał się z hydratacją.
const grouping = ref('LETTER')
onMounted(() => { grouping.value = cookies.get('codexGrouping') ?? 'LETTER' })

const selectGrouping = (value) => {
    grouping.value = value
    cookies.set('codexGrouping', value, { path: '/' })
}

// Wyszukiwanie po tytule, bez względu na wielkość liter i polskie znaki („zakon” znajdzie „Żakon”).
const query = ref('')
const normalize = (text) => text.toLocaleLowerCase('pl').normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/g, 'l')

const visibleEntries = computed(() => {
    const phrase = normalize(query.value.trim())
    return phrase ? props.entries.filter(({ title }) => normalize(title).includes(phrase)) : props.entries
})

const groups = computed(() => {
    if (grouping.value === 'CATEGORY') {
        const byCategory = Object.groupBy(visibleEntries.value, ({ description }) => description || 'Inne')
        return Object.entries(byCategory).sort(([ a ], [ b ]) => a.localeCompare(b, 'pl'))
    }
    return Object.entries(Object.groupBy(visibleEntries.value, ({ title }) => title[0]))
})
</script>

<template>
    <div class="flex flex-col gap-12">
        <div class="flex flex-col md:flex-row md:items-stretch md:justify-between gap-2 md:gap-4">
            <WikiSearch v-model="query" class="w-full md:max-w-sm" />
            <WikiGrouping class="self-start md:self-auto" :selected="grouping" @select="selectGrouping" />
        </div>
        <WikiLetterSection v-for="[ heading, links ] in groups"
                           :key="`${grouping}-${heading}`"
                           :universum="props.universum"
                           :heading="heading"
                           :hide-kind="grouping === 'CATEGORY'"
                           :links="links"
        />
        <p v-if="!groups.length" class="text-slate-500 dark:text-slate-400">Brak haseł pasujących do „{{ query.trim() }}”.</p>
    </div>
</template>
