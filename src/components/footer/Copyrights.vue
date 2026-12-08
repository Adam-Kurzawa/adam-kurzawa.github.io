<script setup>
import { useTranslation } from '@/utils/useTranslation'

const t = useTranslation()
</script>

<template>
  <div class="mt-10 pt-10 border-t border-slate-200 dark:border-slate-800 text-center flex flex-col gap-2">
    <p class="text-slate-500 dark:text-slate-400 text-base">&copy; {{ t("copyrights.arr") }}</p>
    <p class="text-slate-500 dark:text-slate-400 text-sm">{{ t("copyrights.cookies") }}</p>
  </div>
</template>
