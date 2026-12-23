<script setup>
import { BUTTON_STATES, BUTTON_TEXT } from './buttons.js'

// Z `href` renderuje link (np. pobieranie pliku), bez niego przycisk.
// `active` = włączony (np. zapisana zakładka): niebieska ikona.
const props = defineProps([ 'href', 'active' ])
</script>

<template>
    <component :is="props.href ? 'a' : 'button'" :href="props.href" 
        :class="[ { 'inline-block': props.href }, props.active ? '!text-blue-600 dark:!text-blue-400' : BUTTON_TEXT, BUTTON_STATES ]"
        class="p-3 md:p-2 rounded-full transition-colors cursor-pointer">
        <slot></slot>
    </component>
</template>
