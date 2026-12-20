// Adresy stron. Czyste funkcje: można ich używać zarówno w .astro, jak i w wyspach Vue.
export const storyUrl = (id, chapter = 1) => chapter === 1 ? `/story/${id}/` : `/story/${id}/${chapter}/`
// EPUB-y przygotowane ręcznie i serwowane przez BFF (alternata-bff, zasoby epub/<id>.epub)
export const epubUrl = (id) => `${import.meta.env.PUBLIC_ALTERNATA_BFF_HOST}/epub/${encodeURIComponent(id)}`
export const blogUrl = (id) => `/blog/${id}/`
export const codexUrl = (id) => `/${id}/`  // id = "<uniwersum>/<hasło>"
export const wikiUrl = (universum) => `/wiki/${universum}/`
export const storiesUrl = (series) => series ? `/stories/?series=${encodeURIComponent(series)}` : '/stories/'
export const youTubeUrl = (videoId) => `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
