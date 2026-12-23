// Wspólne kolory SecondaryButton i IconButton (oraz wyboru czcionki w czytniku).

export const BUTTON_TEXT = '!text-slate-900 dark:!text-white'

/** Tło po najechaniu i w trakcie kliknięcia. */
export const BUTTON_STATES = 'hover:bg-blue-200 dark:hover:bg-blue-800 active:bg-blue-300 dark:active:bg-blue-700'

/** Niewybrana opcja w przełączniku: bez tła, reszta stanów jak wyżej (z !, bo nadpisuje tło przycisku). */
export const BUTTON_SEGMENT = '!bg-transparent hover:!bg-blue-200 dark:hover:!bg-blue-800 active:!bg-blue-300 dark:active:!bg-blue-700'
