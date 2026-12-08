<script setup>
import HeadphonesIcon from '../icons/HeadphonesIcon.vue';
import PrimaryButton from '../system/PrimaryButton.vue';

// readHref / listenHref: linki przycisków „Przeczytaj” i „Posłuchaj” (zewnętrzne otwierają się w nowej karcie).
// listen: false chowa „Posłuchaj” — wtedy „Przeczytaj” jest głównym (niebieskim) przyciskiem.
const props = defineProps({
    title: String,
    img: String,
    description: Array,
    readHref: String,
    listenHref: String,
    listen: { type: Boolean, default: true }
})
const external = props.readHref?.startsWith('http')
const listenExternal = props.listenHref?.startsWith('http')
</script>

<template>
    <div class="relative overflow-hidden rounded-[1rem] p-6 md:p-12 min-h-[500px] flex flex-col justify-start group shadow-2xl bg-slate-950 text-white dark:ring-1 dark:ring-slate-800">
        <div class="absolute inset-0 z-0">
            <img class="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000" :src="props.img">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>
        <h3 class="text-3xl md:text-4xl font-serif z-10 mb-6 md:mb-10">{{ props.title }}</h3>
        <div class="relative z-10 flex flex-col md:flex-row gap-8">
            <div class="w-full md:w-48 shrink-0 flex flex-col gap-4 md:gap-6">
                <img :alt="props.title" class="w-48 md:w-full mx-auto rounded-[0.8rem] border border-white/5" :src="props.img">
                <PrimaryButton v-if="props.listen" value="Posłuchaj" :href="props.listenHref" :target="listenExternal ? '_blank' : undefined" :rel="listenExternal ? 'noopener' : undefined">
                    <HeadphonesIcon />
                </PrimaryButton>
                <PrimaryButton value="Przeczytaj" :href="props.readHref" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined" :class="props.listen ? '!bg-white/10 hover:!bg-white/20 !backdrop-blur-md shadow-none' : ''">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open" aria-hidden="true"><path d="M12 7v14"></path><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path></svg>
                </PrimaryButton>
            </div>
            <div class="flex-1 flex flex-col gap-4">
                <p v-for="(desc, index) in props.description" :key="`${props.title}-${desc}-${index}`" class="text-slate-300 text-sm leading-relaxed text-left md:text-justify font-light">{{ desc }}</p>
            </div>
        </div>
    </div>
</template>