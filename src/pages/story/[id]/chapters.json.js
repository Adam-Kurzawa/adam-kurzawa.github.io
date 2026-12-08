import { getStories } from '@/lib/content.js'

// Pełna treść opowiadania (HTML rozdziałów) do generowania ePub w przeglądarce.
export async function getStaticPaths() {
	const stories = await getStories()
	return stories.map(story => ({ params: { id: story.metadata.documentId }, props: { story } }))
}

export function GET({ props }) {
	const { metadata, chapters } = props.story
	return Response.json({
		title: metadata.title,
		chapters: chapters.map(chapter => chapter.rendered?.html ?? '')
	})
}
