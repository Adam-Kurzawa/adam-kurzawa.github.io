import { defineConfig } from 'astro/config'
import { fileURLToPath, URL } from 'node:url'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import { satteri } from '@astrojs/markdown-satteri'
import { markdownDecorate } from './src/lib/markdown-decorate.js'

export default defineConfig({
	site: 'https://adamkurzawa.pl',
	trailingSlash: 'ignore',
	integrations: [
		vue({
			appEntrypoint: '/src/vue-app.js',
			template: {
				compilerOptions: {
					isCustomElement: (tag) => tag === 'altcha-widget'
				}
			}
		})
	],
	markdown: {
		processor: satteri({
			// Bez zamiany cudzysłowów i myślników: teksty mają już polską typografię.
			features: { smartPunctuation: false },
			hastPlugins: [markdownDecorate]
		})
	},
	vite: {
		plugins: [tailwindcss()],
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url))
			}
		},
		define: {
			__VUE_I18N_FULL_INSTALL__: true,
			__VUE_I18N_LEGACY_API__: false,
			__INTLIFY_PROD_DEVTOOLS__: false
		}
	}
})
