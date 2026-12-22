import { defineCollection } from 'astro:content'
import { glob, file } from 'astro/loaders'
import { z } from 'astro/zod'

// Daty w treściach są w formacie DD.MM.YYYY (np. "01.05.2025").
const publicationDate = z.string().regex(/^\d{2}\.\d{2}\.\d{4}$/, 'Data musi mieć format DD.MM.YYYY')

// ID = ścieżka pliku bez rozszerzenia, bez zmiany wielkości liter i polskich znaków,
// żeby URL-e zostały takie same jak dotąd (np. /doktryna_solarna/wieloświat).
const idFromPath = ({ entry }) => entry.replace(/\.md$/, '')

// Opowiadanie = katalog: index.md z metadanymi + pliki rozdziałów 01.md, 02.md, ...
const stories = defineCollection({
	loader: glob({
		base: './src/content/stories',
		pattern: '*/index.md',
		generateId: ({ entry }) => entry.split('/')[0]
	}),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		author: z.string().default('Adam Kurzawa'),
		publicationDate,
		series: z.string().optional(),
		// ISBN wydania EPUB, taki jak w pliku epub (z myślnikami); bez niego lista nie pokazuje pola
		isbn: z.string().regex(/^97[89](-\d+){4}$/, 'ISBN musi mieć format 978-83-985421-0-4').optional(),
		youTubeVideoId: z.string().optional(),
		// true: „Słuchaj” na liście otwiera YouTube zamiast odtwarzacza na stronie
		audioOnYouTube: z.boolean().default(false),
		// Plik z public/img (np. "separator.svg") rysowany w miejscu linii --- w treści; bez niego jest „* * *”
		separator: z.string().optional(),
		tags: z.array(z.string()).default([])
	})
})

// Rozdział (scena) opowiadania. ID: "<opowiadanie>/<numer>", np. "bukowe_widziadlo/01".
const chapters = defineCollection({
	loader: glob({
		base: './src/content/stories',
		pattern: '*/[0-9]*.md',
		generateId: idFromPath
	}),
	schema: z.object({
		title: z.string().optional()
	})
})

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '*.md', generateId: idFromPath }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		author: z.string().default('Adam Kurzawa'),
		publicationDate,
		tags: z.array(z.string()).default([])
	})
})

const universes = defineCollection({
	loader: file('./src/content/universes.yaml'),
	schema: z.object({
		order: z.number(),
		title: z.string(),
		description: z.string(),
		logo: z.string(),
		cover: z.string()
	})
})

// Hasło kodeksu. ID: "<uniwersum>/<hasło>", np. "doktryna_solarna/mars".
const codex = defineCollection({
	loader: glob({ base: './src/content/codex', pattern: '*/*.md', generateId: idFromPath }),
	schema: z.object({
		title: z.string(),
		description: z.string().default(''),
		author: z.string().default('Adam Kurzawa'),
		publicationDate: publicationDate.optional(),
		tags: z.array(z.string()).default([])
	})
})

export const collections = { stories, chapters, blog, universes, codex }
