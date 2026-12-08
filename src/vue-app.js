import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'
import { messages } from '@/assets/i18n/messages.js'

// Każda wyspa Vue to osobna aplikacja. Instancje na poziomie modułu są wspólne,
// więc wszystkie wyspy na stronie dzielą te same store'y Pinii (np. powiadomienia).
const i18n = createI18n({ legacy: false, locale: 'pl', messages })
const pinia = createPinia()

export default (app) => {
	app.use(i18n)
	app.use(pinia)
}
