import { ref } from 'vue'
import { AlternataClient } from './AlternataClient'

/**
 * Przełącznik funkcji w alternata-bff (`addComment` albo `sendToKindle`).
 * `enabled` jest false tylko wtedy, gdy backend wprost odpowie, że funkcja jest wyłączona.
 * Błąd sieci albo uśpiony serwer nie blokują formularza: backend i tak sprawdza przełącznik.
 */
export function useFeature(name) {
    const enabled = ref(true)

    const refresh = () => AlternataClient.getFeatures()
        .then(features => { enabled.value = features[name] !== false })
        .catch(() => { enabled.value = true })

    return { enabled, refresh }
}
