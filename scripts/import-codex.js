// Import haseł kodeksu Doktryny Solarnej z wikipedii projektu (notatki Obsidiana).
//
// Użycie:  node scripts/import-codex.js [ścieżka do folderu Wikipedia]
//
// Skrypt odtwarza cały katalog src/content/codex/doktryna_solarna z listy ENTRIES:
// usuwa hasła spoza listy, przepisuje markdown z Obsidiana na zwykły markdown
// i zapisuje grafiki jako WebP w public/img/codex/doktryna_solarna.

import { readFile, writeFile, readdir, mkdir, rm, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const WIKI = resolve(process.argv[2] ?? 'B:/OneDrive/Projekty/Doktryna Solarna/Wikipedia')
// Foldery, w których szukamy grafik osadzonych przez ![[...]]
const IMAGE_DIRS = [ join(WIKI, 'Grafiki'), WIKI, join(WIKI, '..', 'Loga i flagi') ]

const UNIVERSUM = 'doktryna_solarna'
const CONTENT_DIR = join(ROOT, 'src/content/codex', UNIVERSUM)
const IMAGE_DIR = join(ROOT, 'public/img/codex', UNIVERSUM)
const IMAGE_URL = `/img/codex/${UNIVERSUM}`
const IMAGE_MAX_SIZE = 1600
const PUBLICATION_DATE = new Date().toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' })

// file: nazwa notatki w wikipedii (bez .md); slug: segment URL; description: podpis na liście haseł.
// Slugi solian_berey, federacja_solarna i poziom_6 są linkowane ze strony głównej.
const ENTRIES = [
	{ file: 'Almerczycy', slug: 'almerczycy', description: 'Gatunek' },
	{ file: 'Alwersologia', slug: 'alwersologia', description: 'Nauka' },
	{ file: 'Alx Raq Jor', slug: 'alx_raq_jor', description: 'Postać' },
	{ file: 'Atarianie', slug: 'atarianie', description: 'Gatunek' },
	{ file: 'Deag Uyr Wela', slug: 'deag_uyr_wela', description: 'Postać' },
	{ file: 'Doktryna Solarna', slug: 'doktryna_solarna', description: 'Dokument' },
	{ file: 'Eiren Galahad', slug: 'eiren_galahad', description: 'Postać' },
	{ file: 'Federacja Solarna', slug: 'federacja_solarna', description: 'Państwo' },
	{ file: 'Feryjczycy', slug: 'feryjczycy', description: 'Gatunek' },
	{ file: 'Gelahowie', slug: 'gelahowie', description: 'Gatunek' },
	{ file: 'Harmonium', slug: 'harmonium', description: 'Państwo' },
	{ file: 'Joharyci', slug: 'joharyci', description: 'Gatunek' },
	{ file: 'Kult Psi', slug: 'kult_psi', description: 'Religia' },
	{ file: 'Kult solarny', slug: 'kult_solarny', description: 'Religia' },
	{ file: 'Liga Sorneńska', slug: 'liga_sornenska', description: 'Państwo' },
	{ file: 'Naben Wos', slug: 'naben_wos', description: 'Postać' },
	{ file: 'Noktarchat Abyryjski', slug: 'noktarchat_abyryjski', description: 'Państwo' },
	{ file: 'Poziom 6', slug: 'poziom_6', description: 'Organizacja' },
	{ file: 'Solian Berey', slug: 'solian_berey', description: 'Postać' },
	{ file: 'Talowie', slug: 'talowie', description: 'Gatunek' },
	{ file: 'Telrydzi', slug: 'telrydzi', description: 'Gatunek' },
	{ file: 'Teargont Burgundowy', slug: 'teargont_burgundowy', description: 'Postać' },
	{ file: 'Tiv Ozx Dir', slug: 'tiv_ozx_dir', description: 'Postać' },
	{ file: 'Triony', slug: 'triony', description: 'Cząstka subatomowa' },
	{ file: 'Układ Abyrion', slug: 'uklad_abyrion', description: 'Układ gwiezdny' },
	{ file: 'Układ Azyl', slug: 'uklad_azyl', description: 'Układ gwiezdny' },
	{ file: 'Układ Orafiela', slug: 'uklad_orafiela', description: 'Układ gwiezdny' },
	{ file: 'Układ Słoneczny', slug: 'uklad_sloneczny', description: 'Układ gwiezdny' },
	{ file: 'Układ Usil', slug: 'uklad_usil', description: 'Układ gwiezdny' },
	{ file: 'Ultranowa', slug: 'ultranowa', description: 'Zjawisko astronomiczne' },
	{ file: 'Ultraolbrzymy', slug: 'ultraolbrzymy', description: 'Typ gwiazdy' },
	{ file: 'Vuleci', slug: 'vuleci', description: 'Gatunek' },
	{ file: 'Weneton', slug: 'weneton', description: 'Miasto' },
	{ file: 'Wspólnota', slug: 'wspolnota', description: 'Państwo' },
	{ file: 'Wszechświat AV-14', slug: 'wszechswiat_av-14', description: 'Wszechświat' },
	{ file: 'Zakon Solarny', slug: 'zakon_solarny', description: 'Organizacja' },
	{ file: 'Zjednoczenie Petryjskie', slug: 'zjednoczenie_petryjskie', description: 'Organizacja' }
]

// Grafiki zostają tylko w hasłach o gatunkach rozumnych.
const withImages = (entry) => entry.description === 'Gatunek'

const bySlugTarget = new Map(ENTRIES.map(e => [ e.file.toLowerCase(), e ]))
const warnings = []

const findImage = (name) => IMAGE_DIRS.map(dir => join(dir, name)).find(existsSync)

/** Zapisuje grafikę jako WebP (pomija, jeśli wynik jest nowszy od źródła). */
async function convertImage(source, target) {
	if (existsSync(target) && (await stat(target)).mtimeMs >= (await stat(source)).mtimeMs) return
	await sharp(source)
		.resize({ width: IMAGE_MAX_SIZE, height: IMAGE_MAX_SIZE, fit: 'inside', withoutEnlargement: true })
		.webp({ quality: 82 })
		.toFile(target)
}

// Wiersz zwykłego tekstu: Obsidian pokazuje pojedynczy znak nowej linii jako złamanie wiersza,
// markdown skleja takie wiersze w jeden akapit. Dla nich dokładamy twarde złamanie („\”).
const isPlainLine = (line) => line.trim() !== '' && !/^(\s|#|\||[-*+] |\d+\. |>|!\[|```)/.test(line)

/** Przepisuje fragment markdownu spoza bloków kodu. */
function convertText(text, entry, images) {
	if (!withImages(entry)) {
		// Bez grafik znikają też ich podpisy: osobny jednowierszowy akapit tuż nad grafiką,
		// niezakończony kropką (np. „Wielka Świątynia Wszechświatła w Wenetonie”).
		text = text
			.replace(/(^|\n\n)[^\n#|>!-][^\n]*[^.!?:\n]\n(?=!\[\[)/g, '$1')
			.replace(/!\[\[[^\]]+\]\]/g, '\n\n')
	}

	// Kolejne osadzone grafiki (także rozdzielone pustymi wierszami) idą do jednego akapitu.
	text = text.replace(/(?:!\[\[[^\]]+\]\][ \t]*\n?\s*)+/g, (group) => {
		const names = [ ...group.matchAll(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g) ].map(m => m[1].trim())
		const markdown = names.map(name => {
			const source = findImage(name)
			if (!source) { warnings.push(`${entry.file}: brak grafiki „${name}”`); return '' }
			const file = `${entry.slug}-${images.length + 1}.webp`
			images.push({ source, file })
			return `![${entry.file}](${IMAGE_URL}/${file})`
		}).filter(Boolean)
		return markdown.length ? `\n\n${markdown.join(' ')}\n\n` : '\n\n'
	})

	// [[Hasło]], [[Hasło|etykieta]], [[Hasło#sekcja|etykieta]]: link, jeśli hasło jest w kodeksie.
	text = text.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, target, label) => {
		const linked = bySlugTarget.get(target.trim().toLowerCase())
		const name = (label ?? target).trim()
		return linked ? `[${name}](/${UNIVERSUM}/${linked.slug}/)` : name
	})

	const lines = text.split('\n')
		// Samotne „X” to w wikipedii znacznik opisu do uzupełnienia.
		.filter(line => line.trim() !== 'X')
	return lines
		.map((line, i) => isPlainLine(line) && isPlainLine(lines[i + 1] ?? '') ? `${line.trimEnd()}\\` : line)
		.join('\n')
}

function convertMarkdown(markdown, entry, images) {
	// Części o nieparzystych indeksach to bloki kodu (np. diagramy mermaid): zostają bez zmian.
	const body = markdown
		.replace(/\r\n/g, '\n')
		.split(/(^```[\s\S]*?^```)/m)
		.map((part, i) => i % 2 ? part : convertText(part, entry, images))
		.join('')
		.replace(/\n{3,}/g, '\n\n')
		.trim()

	const frontmatter = [
		'---',
		`title: ${JSON.stringify(entry.file)}`,
		`description: ${JSON.stringify(entry.description)}`,
		'author: "Adam Kurzawa"',
		`publicationDate: "${PUBLICATION_DATE}"`,
		'tags: []',
		'---'
	].join('\n')

	return `${frontmatter}\n\n${body}\n`
}

async function main() {
	await mkdir(CONTENT_DIR, { recursive: true })
	await mkdir(IMAGE_DIR, { recursive: true })

	for (const file of await readdir(CONTENT_DIR))
		if (file.endsWith('.md')) await rm(join(CONTENT_DIR, file))

	const usedImages = new Set()
	for (const entry of ENTRIES) {
		const path = join(WIKI, `${entry.file}.md`)
		if (!existsSync(path)) { warnings.push(`${entry.file}: brak notatki w wikipedii`); continue }

		const images = []
		const markdown = convertMarkdown(await readFile(path, 'utf8'), entry, images)
		if (markdown.endsWith('---\n\n\n')) warnings.push(`${entry.file}: notatka jest pusta`)

		await writeFile(join(CONTENT_DIR, `${entry.slug}.md`), markdown)
		for (const { source, file } of images) {
			await convertImage(source, join(IMAGE_DIR, file))
			usedImages.add(file)
		}
		console.log(`${entry.slug}.md${images.length ? ` (grafiki: ${images.length})` : ''}`)
	}

	// Grafiki po usuniętych osadzeniach
	for (const file of await readdir(IMAGE_DIR))
		if (!usedImages.has(file)) await rm(join(IMAGE_DIR, file))

	for (const warning of warnings) console.warn(`UWAGA: ${warning}`)
}

await main()
