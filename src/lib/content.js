import { getCollection } from 'astro:content'
import { blogUrl, codexUrl, storyUrl } from './urls.js'

export * from './urls.js'

// Metadane w kształcie, którego oczekują komponenty Vue (wcześniej z metaindex.json).

const year = (publicationDate) => Number(publicationDate.slice(-4))

/** Opowiadania z rozdziałami posortowanymi po nazwie pliku. */
export async function getStories() {
	const [stories, chapters] = await Promise.all([getCollection('stories'), getCollection('chapters')])

	return stories.map(story => {
		const own = chapters
			.filter(c => c.id.startsWith(`${story.id}/`))
			.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))

		const titles = own.map(c => c.data.title)

		return {
			metadata: {
				...story.data,
				documentId: story.id,
				documentType: 'story',
				href: storyUrl(story.id),
				chaptersCount: own.length,
				chaptersCharacters: own.map(c => c.body?.length ?? 0),
				charactersCount: own.reduce((sum, c) => sum + (c.body?.length ?? 0), 0),
				chapterTitles: titles.some(Boolean) ? titles : undefined
			},
			chapters: own
		}
	})
}

/** Wpisy bloga od najnowszego. */
export async function getBlogPosts() {
	const posts = await getCollection('blog')
	const toDate = (d) => { const [dd, mm, yyyy] = d.split('.'); return new Date(+yyyy, +mm - 1, +dd) }

	return posts
		.map(post => ({ ...post.data, documentId: post.id, documentType: 'blog', href: blogUrl(post.id), charactersCount: post.body?.length ?? 0 }))
		.sort((a, b) => toDate(b.publicationDate) - toDate(a.publicationDate))
}

/** Wpisy bloga pogrupowane po roku: [[rok, wpisy], ...], od najnowszego roku. */
export async function getBlogPostsByYear() {
	const groups = new Map()
	for (const post of await getBlogPosts()) {
		const y = year(post.publicationDate)
		groups.set(y, [...(groups.get(y) ?? []), post])
	}
	return [...groups.entries()].sort(([a], [b]) => b - a)
}

/** Uniwersa z hasłami kodeksu, w kolejności z universes.yaml. */
export async function getUniverses() {
	const [universes, entries] = await Promise.all([getCollection('universes'), getCollection('codex')])

	return universes
		.sort((a, b) => a.data.order - b.data.order)
		.map(u => ({
			...u.data,
			universum: u.id,
			values: entries
				.filter(e => e.id.startsWith(`${u.id}/`))
				.map(e => ({ ...e.data, documentId: e.id, documentType: u.id, href: codexUrl(e.id) }))
				.sort((a, b) => a.title.localeCompare(b.title, 'pl'))
		}))
}
