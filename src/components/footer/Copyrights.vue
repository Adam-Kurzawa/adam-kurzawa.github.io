<script setup>
import { useTranslation } from '@/utils/useTranslation'

const t = useTranslation()
</script>

<template>
  <div class="mt-10 pt-10 border-t border-slate-200 dark:border-slate-800 text-center flex flex-col gap-2">
    <p class="text-slate-500 dark:text-slate-400 text-base">&copy; {{ t("copyrights.arr") }}</p>
    <p class="text-sm"><a class="inline-block py-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-600 [text-decoration-line:underline] underline-offset-4 transition-colors" href="/polityka-prywatnosci/">{{ t("copyrights.privacy") }}</a></p>
  </div>
</template>
