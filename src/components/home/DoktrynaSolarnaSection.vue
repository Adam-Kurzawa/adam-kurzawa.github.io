<script setup>
import { useTranslation } from '@/utils/useTranslation'
import { useStaticAsset } from '@/utils/useStaticAsset'
import { codexUrl, wikiUrl } from '@/lib/urls.js'
import HighlightedTag from '../system/HighlightedTag.vue'
import DownloadIcon from '../icons/DownloadIcon.vue'
import HeadphonesIcon from '../icons/HeadphonesIcon.vue'
import ArrowRightIcon from '../icons/ArrowRightIcon.vue'

const t = useTranslation()

// firstVolume: Tom I z metadanych opowiadania, przekazany przez stronę Astro
// { title, description, readHref, epubHref, audiobookHref, pages }
const props = defineProps([ 'firstVolume' ])

// Hasła bez wpisu w kodeksie (entry: undefined) wyświetlają się jako karta bez linku.
const codexEntries = [
    { key: 'placeholder' },
    { key: 'kult' },
    { key: 'doktryna' },
    { key: 'berey', entry: 'doktryna_solarna/solian_berey' }
]

// Frakcje jako kafelki z logo (PNG jako maska, kolor jasnoszary)
const factions = [
    { key: 'federacja', logo: 'ds_emblem.png', entry: 'doktryna_solarna/federacja_solarna' },
    { key: 'wspolnota', logo: 'ds_wspolnota.png' },
    // logoClass: optyczne wyrównanie, gdy znak ma w pliku duży margines
    { key: 'kult-psi', logo: 'ds_kult_psi.png', logoClass: 'scale-[1.3]' },
    { key: 'poziom-szosty', logo: 'ds_poziom_szosty.png', entry: 'doktryna_solarna/poziom_6' }
]

const announcedVolumes = [
    { number: '2', roman: 'II', art: 'sun' },
    { number: '3', roman: 'III', art: 'eclipse' }
]

// Nagłówki jak Header2 („Moje wydania”), ale zawsze białe i z bursztynowym podkreśleniem
const heading = 'text-3xl font-serif text-white mb-2'
const underline = 'w-20 h-1 rounded-2xl bg-amber-400'
const serif = "font-['Playfair_Display'] font-bold tracking-tight text-white"
</script>

<template>
    <!-- Sekcja zawsze ciemna, niezależnie od trybu strony -->
    <section class="ds relative overflow-hidden bg-[#060912] text-slate-300">
        <div class="ds-stars absolute inset-0 pointer-events-none" aria-hidden="true"></div>

        <!-- Hero: grafika i logo serii -->
        <div class="relative h-[10rem] md:h-[15rem] flex items-end justify-center">
            <div class="absolute inset-0">
                <img class="w-full h-full object-cover opacity-50" :src="useStaticAsset('ds-front.webp')" alt="" aria-hidden="true">
                <div class="absolute inset-0 bg-gradient-to-b from-[#060912]/30 via-[#060912]/60 to-[#060912]"></div>
            </div>
            <h2 class="relative z-10 w-full max-w-7xl px-6 pb-4 md:pb-10">
                <img class="w-[92%] max-w-5xl mx-auto drop-shadow-[0_0_30px_rgba(0,0,0,0.6)]" :src="useStaticAsset('doktryna_solarna_dark.png')" alt="Doktryna Solarna">
            </h2>
        </div>

        <div class="relative z-10 max-w-7xl mx-auto px-6 pt-16 md:pt-20">
            <!-- O serii -->
            <div>
                <div class="mb-8">
                    <h3 :class="heading">{{ t('doktryna-card.about.title') }}</h3>
                    <div :class="underline"></div>
                </div>
                <!-- Zdjęcie po prawej (na telefonie nad tekstem), w oryginalnych proporcjach -->
                <div class="flex flex-col md:flex-row-reverse gap-8 lg:gap-12 md:items-start">
                    <img class="w-full md:w-2/5 lg:w-[38%] shrink-0 h-auto rounded-xl border border-white/10" :src="useStaticAsset('ds_federacja.webp')" width="1254" height="1254" loading="lazy" alt="Flaga Federacji Solarnej nad gmachem z kolumnadą">
                    <div class="space-y-4 text-sm md:text-base leading-relaxed text-slate-300">
                        <p v-for="i in 4" :key="i">{{ t(`doktryna-card.about.text.${i - 1}`) }}</p>
                    </div>
                </div>
            </div>

            <!-- Codex -->
            <div class="mt-20 md:mt-24">
                <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                    <div>
                        <h3 :class="heading">{{ t('doktryna-card.codex.title') }}</h3>
                        <div :class="underline"></div>
                    </div>
                    <a :href="wikiUrl('doktryna_solarna')" class="group shrink-0 whitespace-nowrap self-start md:self-auto inline-flex items-center gap-1 text-xs md:text-sm font-semibold !text-amber-400 hover:!text-amber-300 [text-decoration-line:underline] underline-offset-4 decoration-amber-400/50 transition-colors">
                        {{ t('doktryna-card.codex.all') }}
                        <ArrowRightIcon size="14" />
                    </a>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <component v-for="item in codexEntries" :key="item.key"
                        :is="item.entry ? 'a' : 'div'" :href="item.entry ? codexUrl(item.entry) : undefined"
                        class="block rounded-xl border border-white/10 bg-[#0c1124]/80 p-5 transition-colors"
                        :class="item.entry ? 'hover:border-amber-400/40 hover:bg-[#10162e]' : ''">
                        <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">{{ t(`doktryna-card.codex.entries.${item.key}.kind`) }}</p>
                        <p :class="serif" class="text-xl mb-2">{{ t(`doktryna-card.codex.entries.${item.key}.title`) }}</p>
                        <p class="text-xs md:text-sm leading-relaxed text-slate-400">{{ t(`doktryna-card.codex.entries.${item.key}.text`) }}</p>
                    </component>
                </div>

                <!-- Frakcje -->
                <p class="mt-10 mb-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-slate-400">{{ t('doktryna-card.codex.factions.title') }}</p>
                <!-- Logo nad nazwą; każde słowo nazwy w osobnej linii -->
                <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                    <component v-for="faction in factions" :key="faction.key"
                        :is="faction.entry ? 'a' : 'div'" :href="faction.entry ? codexUrl(faction.entry) : undefined"
                        class="flex flex-col items-center gap-4 rounded-xl px-4 py-6 text-center transition-colors"
                        :class="faction.entry ? 'hover:bg-[#10162e] active:bg-[#161e3d]' : ''">
                        <div class="ds-mask shrink-0 w-[4.375rem] h-[4.375rem] bg-slate-300" :class="faction.logoClass" :style="{ '--emblem': `url(${useStaticAsset(faction.logo)})` }" aria-hidden="true"></div>
                        <p :class="serif" class="text-lg leading-tight">
                            <span v-for="word in t(`doktryna-card.codex.factions.${faction.key}`).split(' ')" :key="word" class="block">{{ word }}</span>
                        </p>
                    </component>
                </div>
            </div>
        </div>

        <!-- Złota linia z poświatą -->
        <div class="relative mt-20 md:mt-24" aria-hidden="true">
            <!-- Linia dochodzi do boków godła, ale nie biegnie pod nim: połowa godła = 2.5rem / 3rem -->
            <div class="absolute left-0 top-0 h-px w-[calc(50%-2.5rem)] md:w-[calc(50%-3rem)] bg-gradient-to-r from-amber-500/10 to-amber-400/60"></div>
            <div class="absolute right-0 top-0 h-px w-[calc(50%-2.5rem)] md:w-[calc(50%-3rem)] bg-gradient-to-l from-amber-500/10 to-amber-400/60"></div>
            <div class="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_40%_100%_at_50%_0%,rgba(245,158,11,0.22),transparent)]"></div>
            <!-- Godło serii na środku linii; PNG służy jako maska, więc ma dokładnie kolor linii -->
            <div class="ds-mask absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-amber-400"
                :style="{ '--emblem': `url(${useStaticAsset('ds_emblem.png')})` }"></div>
        </div>

        <!-- Trylogia -->
        <div class="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 md:pb-32">
            <div class="mb-8">
                <h3 :class="heading">{{ t('doktryna-card.trilogy.label') }}</h3>
                <div :class="underline"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Tom I -->
                <article class="group flex flex-col rounded-xl overflow-hidden border border-amber-400/40 bg-[#0c1124] shadow-[0_0_70px_-15px_rgba(245,158,11,0.45)]">
                    <div class="relative h-48 bg-[#0b1020] overflow-hidden">
                        <img v-if="props.firstVolume?.cover" :src="props.firstVolume.cover" :alt="props.firstVolume.title" class="absolute inset-0 w-full h-full object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105">
                        <div class="absolute inset-0 bg-gradient-to-b from-[#060912]/60 via-transparent to-[#0c1124]/40"></div>
                        <span class="absolute top-4 left-4 text-xs font-bold uppercase tracking-[0.3em] text-white">{{ t('doktryna-card.trilogy.volume') }} I</span>
                        <HighlightedTag class="absolute top-3.5 right-4 !text-[10px] !px-2" :value="t('doktryna-card.trilogy.available')" />
                    </div>
                    <div class="flex flex-col flex-1 p-5 md:p-6">
                        <h4 :class="serif" class="text-2xl mb-3">
                            <a v-if="props.firstVolume?.readHref" :href="props.firstVolume.readHref" class="!text-white hover:!text-amber-300 transition-colors">{{ props.firstVolume.title }}</a>
                            <template v-else>{{ props.firstVolume?.title }}</template>
                        </h4>
                        <p class="text-xs md:text-sm leading-relaxed text-slate-400 mb-3">{{ props.firstVolume?.description }}</p>
                        <p v-if="props.firstVolume?.pages" class="text-[11px] text-slate-500 mb-5">
                            ~{{ props.firstVolume.pages }} {{ t('doktryna-card.trilogy.pages') }}<template v-if="props.firstVolume.audiobookHref"> · {{ t('doktryna-card.trilogy.audiobook').toLowerCase() }}</template>
                        </p>
                        <div class="mt-auto grid grid-cols-2 gap-2">
                            <a v-if="props.firstVolume?.epubHref" :href="props.firstVolume.epubHref" class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 !text-slate-950 text-xs font-bold uppercase tracking-wider transition-colors">
                                <DownloadIcon size="14" /> EPUB
                            </a>
                            <a v-if="props.firstVolume?.audiobookHref" :href="props.firstVolume.audiobookHref" target="_blank" rel="noopener" class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-white/50 hover:border-white hover:bg-white/5 !text-white text-xs font-bold transition-colors">
                                <HeadphonesIcon size="14" /> {{ t('doktryna-card.trilogy.audiobook') }}
                            </a>
                        </div>
                    </div>
                </article>

                <!-- Tomy II i III: zapowiedzi -->
                <article v-for="volume in announcedVolumes" :key="volume.number" class="group flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#0c1124]">
                    <div class="relative h-48 bg-[#0b1020] flex items-center justify-center">
                        <span class="absolute top-4 left-4 text-xs font-bold uppercase tracking-[0.3em] text-white">{{ t('doktryna-card.trilogy.volume') }} {{ volume.roman }}</span>
                        <span class="absolute top-3.5 right-4 px-2 py-1 bg-white text-slate-950 text-[10px] font-bold uppercase rounded">{{ t('doktryna-card.trilogy.announced') }}</span>
                        <div v-if="volume.art === 'sun'" class="ds-art-sun transition-transform duration-700 group-hover:scale-105"></div>
                        <div v-else class="ds-art-eclipse transition-transform duration-700 group-hover:scale-105"></div>
                    </div>
                    <div class="flex flex-col flex-1 p-5 md:p-6">
                        <h4 :class="serif" class="text-2xl mb-3">{{ t(`doktryna-card.trilogy.volumes.${volume.number}.title`) }}</h4>
                        <p class="text-xs md:text-sm leading-relaxed text-slate-400 mb-3">{{ t(`doktryna-card.trilogy.volumes.${volume.number}.text`) }}</p>
                        <p class="text-[11px] text-slate-500 mb-5">{{ t('doktryna-card.trilogy.premiere') }}: {{ t(`doktryna-card.trilogy.volumes.${volume.number}.premiere`) }}</p>
                        <span class="mt-auto flex items-center justify-center px-3 py-2.5 rounded-lg bg-slate-800/60 text-slate-400 text-xs font-bold cursor-default">{{ t('doktryna-card.trilogy.in-progress') }}</span>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Rzadkie, drobne gwiazdy na tle całej sekcji */
.ds-stars {
    background-image:
        radial-gradient(1px 1px at 23px 41px, rgba(255, 255, 255, 0.35), transparent),
        radial-gradient(1px 1px at 157px 113px, rgba(255, 255, 255, 0.25), transparent),
        radial-gradient(1px 1px at 241px 19px, rgba(255, 255, 255, 0.3), transparent),
        radial-gradient(1px 1px at 89px 207px, rgba(255, 255, 255, 0.2), transparent),
        radial-gradient(1px 1px at 283px 251px, rgba(255, 255, 255, 0.3), transparent),
        radial-gradient(1.5px 1.5px at 197px 173px, rgba(255, 255, 255, 0.2), transparent);
    background-size: 300px 300px;
}

.ds-mask {
    -webkit-mask: var(--emblem) center / contain no-repeat;
    mask: var(--emblem) center / contain no-repeat;
}

/* Tom II: rozżarzone słońce */
.ds-art-sun {
    width: 11rem;
    height: 11rem;
    border-radius: 9999px;
    background: radial-gradient(circle, #fff7d6 0%, #fde68a 14%, #f5c26b 26%, rgba(205, 150, 90, 0.45) 42%, rgba(120, 90, 70, 0.18) 58%, transparent 72%);
}

/* Tom III: zaćmienie */
.ds-art-eclipse {
    width: 4.5rem;
    height: 4.5rem;
    border-radius: 9999px;
    background: #000;
    box-shadow:
        0 0 0 3px #fcd34d,
        0 0 18px 6px rgba(245, 158, 11, 0.75),
        0 0 50px 18px rgba(234, 88, 12, 0.35);
}
</style>
