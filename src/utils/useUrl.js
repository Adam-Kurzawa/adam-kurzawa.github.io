import { ref } from 'vue'

export function useUrl() {
    return ref(typeof window === 'undefined' ? '' : window.location.href)
}
