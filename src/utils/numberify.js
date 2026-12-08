/** Grupuje cyfry po trzy od prawej, np. 78345 → "78 345". */
export const numberify = (number) => {
    const digits = String(Math.trunc(Number(number) || 0))
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
