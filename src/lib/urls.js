// Adresy stron. Czyste funkcje: można ich używać zarówno w .astro, jak i w wyspach Vue.
export const storyUrl = (id, chapter = 1) => chapter === 1 ? `/story/${id}/` : `/story/${id}/${chapter}/`
export const storyChaptersJsonUrl = (id) => `/story/${id}/chapters.json`
export const blogUrl = (id) => `/blog/${id}/`
export const codexUrl = (id) => `/${id}/`  // id = "<uniwersum>/<hasło>"
export const wikiUrl = (universum) => `/wiki/${universum}/`
export const storiesUrl = (series) => series ? `/stories/?series=${encodeURIComponent(series)}` : '/stories/'
export const youTubeUrl = (videoId) => `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
