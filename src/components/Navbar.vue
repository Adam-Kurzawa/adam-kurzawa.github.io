<script setup>
import { useTranslation } from '@/utils/useTranslation'
import { showBlog } from '@/lib/flags.js'

const t = useTranslation()

</script>

<template>
  <div class="max-w-[1400px] mx-auto h-full px-6 md:px-12">
    <div class="flex justify-between items-center h-full relative">
      <div class="hidden lg:flex flex-1"></div>
			<a href="/" class="logo text-slate-900 dark:text-white">Alternata</a>
      <nav class="hidden lg:flex items-center justify-end space-x-8 flex-1">
				<a href="/stories/" class="group relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
          {{ t("navbar.stories") }}
          <span class="absolute -bottom-1 left-0 w-0 h-px bg-blue-600 transition-all duration-300 group-hover:w-full "></span>
        </a>
				<a v-if="showBlog" href="/blog/" class="group relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
          {{ t("navbar.blog") }}
          <span class="absolute -bottom-1 left-0 w-0 h-px bg-blue-600 transition-all duration-300 group-hover:w-full "></span>
        </a>
        <a href="/codex/" class="group relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
          {{ t("navbar.codex") }}
          <span class="absolute -bottom-1 left-0 w-0 h-px bg-blue-600 transition-all duration-300 group-hover:w-full "></span>
        </a>
				<a href="/about/" class="group relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
          {{ t("navbar.about") }}
          <span class="absolute -bottom-1 left-0 w-0 h-px bg-blue-600 transition-all duration-300 group-hover:w-full "></span>
        </a>
      </nav>
      <div class="flex items-center gap-1 lg:gap-5 lg:pl-8 lg:border-l border-slate-200 dark:border-slate-800 lg:ml-8">
        <!-- Menu mobilne bez JS: <details> rozwija panel z linkami. -->
        <details class="mobile-menu lg:hidden">
          <summary class="flex items-center justify-center w-11 h-11 cursor-pointer list-none rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-open" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-close" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </summary>
          <nav class="absolute left-0 right-0 top-full -mx-6 md:-mx-12 flex flex-col bg-white dark:bg-slate-950 border-t border-b border-slate-200 dark:border-slate-800 shadow-lg">
            <a href="/stories/" class="px-6 md:px-12 py-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900">{{ t("navbar.stories") }}</a>
            <a v-if="showBlog" href="/blog/" class="px-6 md:px-12 py-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900">{{ t("navbar.blog") }}</a>
            <a href="/codex/" class="px-6 md:px-12 py-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900">{{ t("navbar.codex") }}</a>
            <a href="/about/" class="px-6 md:px-12 py-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900">{{ t("navbar.about") }}</a>
          </nav>
        </details>
        <!-- Obsługa kliknięcia: skrypt w BaseLayout (atrybut data-theme-toggle). Ikona: księżyc w jasnym, słońce w ciemnym. -->
        <button data-theme-toggle type="button" class="flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto rounded-full cursor-pointer !text-slate-400 hover:!text-slate-900 dark:hover:!text-white transition-all hover:scale-110 active:scale-95" title="Przełącz tryb ciemny" aria-label="Przełącz tryb ciemny">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon dark:hidden" aria-hidden="true">
            <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path>
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun hidden dark:block" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.logo {
  transition: color 0.5s ease;
  text-decoration: none;
  font-family: 'Yeseva One' !important;
  font-weight: 300 !important;
  font-style: normal !important;
  font-size: 2rem;
}

.logo:hover {
  color: var(--color-blue-600);
}

@media (max-width: 1023px) {
  .logo {
    font-size: 1.75rem;
  }
}

.mobile-menu summary::-webkit-details-marker {
  display: none;
}

.mobile-menu .icon-close,
.mobile-menu[open] .icon-open {
  display: none;
}

.mobile-menu[open] .icon-close {
  display: block;
}
</style>