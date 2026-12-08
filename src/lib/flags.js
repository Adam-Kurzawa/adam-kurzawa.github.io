// Flagi funkcji z env (PUBLIC_*, wbudowywane przy buildzie).

/** Blog widoczny w nawigacji i na stronie głównej. Strony /blog/ działają zawsze. */
export const showBlog = import.meta.env.PUBLIC_SHOW_BLOG === 'true'
