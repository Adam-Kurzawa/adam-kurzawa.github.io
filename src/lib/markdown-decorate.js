import { H1_STYLE, H2_STYLE, H3_STYLE, H4_STYLE } from '../components/system/headers.js'

// Wtyczka hast dla procesora Markdown Sätteri (domyślny w Astro 7).
// Dokłada klasy Tailwinda do HTML-a z markdownu: przy buildzie robi to samo,
// co wcześniej useMarkdown.js robił w przeglądarce.

const IMG = 'cursor-zoom-in rounded-[0.5rem] transition-opacity hover:opacity-90'
const THEAD = 'bg-slate-50 text-slate-600 !text-base !font-bold !uppercase tracking-wider font-inter border-t border-t-slate-200 border-b border-b-slate-200 border-l border-l-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-t-slate-700 dark:border-b-slate-700 dark:border-l-slate-700'
const TR = 'border-l border-l-slate-200 dark:border-l-slate-700'
const TH = 'border-r border-r-slate-200 dark:border-r-slate-700 py-2 px-4'
const TD = 'py-2 px-4 border-r border-r-slate-200 border-b border-b-slate-200 dark:border-r-slate-700 dark:border-b-slate-700'

const BY_TAG = { img: IMG, thead: THEAD, tr: TR, th: TH, td: TD, h1: H1_STYLE, h2: H2_STYLE, h3: H3_STYLE, h4: H4_STYLE }

function addClasses(node, ctx, classes) {
	const current = node.properties?.className ?? []
	ctx.setProperty(node, 'className', [ ...(Array.isArray(current) ? current : [ current ]), ...classes.split(' ') ])
}

// Akapity dialogowe (zaczynające się od półpauzy) nie dostają wcięcia.
function startsWithDash(p) {
	const first = p.children?.[0]
	return first?.type === 'text' && first.value.startsWith('–')
}

// Akapit z samych grafik (osadzenia z wikipedii): bez wcięcia, grafiki w wyśrodkowanym rzędzie.
function onlyImages(p) {
	const children = p.children ?? []
	return children.some(c => c.tagName === 'img')
		&& children.every(c => c.tagName === 'img' || (c.type === 'text' && c.value.trim() === ''))
}

export const markdownDecorate = {
	name: 'alternata-decorate',
	element: [
		{
			filter: Object.keys(BY_TAG),
			visit(node, ctx) {
				addClasses(node, ctx, BY_TAG[node.tagName])
				// h2 + podkreślenie pod spodem: div > [h2, div.underline]
				if (node.tagName === 'h2') {
					ctx.wrapNode(node, {
						type: 'element',
						tagName: 'div',
						properties: {},
						children: [ { type: 'element', tagName: 'div', properties: { className: [ 'underline' ] }, children: [] } ]
					})
				}
			}
		},
		{
			filter: [ 'p' ],
			visit(node, ctx) {
				if (onlyImages(node)) addClasses(node, ctx, 'image-row')
				else if (!startsWithDash(node)) addClasses(node, ctx, 'indent-8')
			}
		},
		{
			filter: [ 'code' ],
			visit(node, ctx) {
				if (ctx.parent(node)?.tagName !== 'pre') addClasses(node, ctx, 'code-inline')
			}
		}
	]
}
