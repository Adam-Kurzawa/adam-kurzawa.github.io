<script setup>
import { useTemplateRef, onMounted, onUnmounted, computed } from 'vue';
import 'altcha'
import { useTranslation } from '@/utils/useTranslation'

const emit = defineEmits([ 'verified' ])
const t = useTranslation()

const altchaWidget = useTemplateRef('altcha-widget')

const challengeUrl = computed(() => import.meta.env.PUBLIC_ALTERNATA_BFF_HOST + '/challenge')

// Bez ważnego rozwiązania (reset, wygaśnięcie, błąd) formularz dostaje `null`.
const onStateChange = (ev) => {
    if (ev.detail)
        emit('verified', ev.detail.state === 'verified' ? ev.detail.payload ?? null : null)
}

// Token działa raz, więc po wysłaniu formularza trzeba potwierdzić od nowa.
defineExpose({ reset: () => altchaWidget.value?.reset() })

onMounted(() => {
    if(altchaWidget.value)
        altchaWidget.value.addEventListener('statechange', onStateChange)
})

onUnmounted(() => {
    if(altchaWidget.value)
        altchaWidget.value.removeEventListener('statechange', onStateChange)
})
</script>

<template>
    <altcha-widget ref="altcha-widget" :challengeurl="challengeUrl" :strings="JSON.stringify({ label: t('altcha.label') })"></altcha-widget>
</template>

<style>
/* Widget w układzie pól z Input.vue: checkbox w szarej komórce po lewej (jak ikona prefiksu),
   dalej etykieta, a logo i stopka ALTCHA po prawej w tej samej linii.
   Własne style widgetu mają niższą specyficzność (jedna klasa), więc !important jest zbędne. */
altcha-widget {
	--altcha-color-base: var(--color-white);
	--altcha-color-border: var(--color-slate-200);
	--altcha-color-border-focus: var(--color-blue-500);
	--altcha-color-active: var(--color-blue-600);
	--altcha-color-error-text: var(--color-red-600);
	--altcha-border-radius: 0.5rem;
	--altcha-max-width: 100%;
	--altcha-prefix: var(--color-slate-50);
	--altcha-checkbox-border: var(--color-slate-300);
	--altcha-color-text: var(--color-slate-500);

	display: block;
	container-type: inline-size;
}

.dark altcha-widget {
	--altcha-color-base: var(--color-slate-900);
	--altcha-color-border: var(--color-slate-800);
	--altcha-prefix: var(--color-slate-900);
	--altcha-checkbox-border: var(--color-slate-600);
	--altcha-color-text: var(--color-slate-400);
}

altcha-widget .altcha {
	flex-flow: row wrap;
	align-items: center;
}

altcha-widget .altcha-main {
	flex: 1;
	gap: 0;
	min-height: 3rem;
	padding: 0;
}

altcha-widget .altcha-checkbox {
	align-self: stretch;
	flex: none;
	width: 3rem;
	height: auto;
	border-radius: calc(var(--altcha-border-radius) - 1px) 0 0 calc(var(--altcha-border-radius) - 1px);
	background-color: var(--altcha-prefix);
}

altcha-widget .altcha-checkbox input {
	appearance: none;
	width: 1.125rem;
	height: 1.125rem;
	border: 1px solid var(--altcha-checkbox-border);
	border-radius: 0.25rem;
	outline: none;
	background: var(--altcha-color-base) center / 0.75rem no-repeat;
	cursor: pointer;
	transition: border-color 0.15s, background-color 0.15s;
}

altcha-widget .altcha-checkbox input:hover,
altcha-widget .altcha-checkbox input:focus-visible {
	border-color: var(--altcha-color-active);
}

altcha-widget .altcha-checkbox input:checked {
	border-color: var(--altcha-color-active);
	background-color: var(--altcha-color-active);
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E");
}

altcha-widget .altcha-checkbox .altcha-spinner {
	inset: 0;
	width: 1.25rem;
	height: 1.25rem;
	margin: auto;
	color: var(--altcha-color-active);
}

altcha-widget .altcha-label {
	padding: 0.75rem 0.5rem 0.75rem 1rem;
}

altcha-widget .altcha-logo {
	display: block;
}

altcha-widget .altcha-logo svg {
	width: 1.125rem;
	height: 1.125rem;
}

altcha-widget .altcha-footer {
	padding: 0 1rem 0 0.375rem;
	white-space: nowrap;
}

/* Komunikat błędu pod spodem, na całą szerokość */
altcha-widget .altcha-error {
	order: 1;
	flex-basis: 100%;
	padding: 0 1rem 0.75rem;
}

/* W wąskim formularzu z „Protected by ALTCHA” zostaje samo „ALTCHA”, żeby wszystko zmieściło się w linii */
@container (max-width: 26rem) {
	altcha-widget .altcha-footer > div {
		font-size: 0;
	}

	altcha-widget .altcha-footer a {
		font-size: 0.75rem;
	}

	altcha-widget .altcha-footer {
		padding-right: 0.75rem;
	}

	altcha-widget .altcha-label {
		padding-inline: 0.75rem 0.25rem;
	}
}

@container (max-width: 18.5rem) {
	altcha-widget .altcha-label {
		font-size: 0.875rem;
	}
}
</style>
