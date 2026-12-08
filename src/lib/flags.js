// Flagi funkcji z env (PUBLIC_*, wbudowywane przy buildzie).

/** Blog widoczny w nawigacji i na stronie głównej. Strony /blog/ działają zawsze. */
export const showBlog = import.meta.env.PUBLIC_SHOW_BLOG === 'true'

/**
 * Odtwarzacz audio na stronie. Wyłączony: „Słuchaj” otwiera audiobook na YouTube.
 * Opowiadania z `audioOnYouTube: true` zawsze otwierają YouTube.
 */
export const showAudioPlayer = import.meta.env.PUBLIC_SHOW_AUDIO_PLAYER === 'true'
