import { saveAs } from 'file-saver'
import { AlternataClient } from './AlternataClient'
import { storyChaptersJsonUrl } from '@/lib/urls.js'

// Generuje ePub w przeglądarce (jEpub ładowany na stronach czytnika).
// Treść rozdziałów pobiera z /story/<id>/chapters.json, generowanego przy buildzie.
export class EpubService {

    static async saveAsEpub(metadata, chapterName, locale) {
        const blob = await EpubService.#generateEpub(metadata, chapterName, locale)
        saveAs(blob, `${metadata.title}.epub`)
    }

    static async sendAsEpub(metadata, chapterName, locale, kindleMail, altchaToken) {
        const blob = await EpubService.#generateEpub(metadata, chapterName, locale)
        return AlternataClient.sendEmail(blob, metadata.title, kindleMail, altchaToken)
    }

    static async #loadChapters(documentId) {
        const response = await fetch(storyChaptersJsonUrl(documentId))
        if (!response.ok)
            throw new Error(`Nie udało się pobrać rozdziałów: ${response.status}`)
        return (await response.json()).chapters
    }

    static async #generateEpub(metadata, chapterName, locale) {
        const chapters = await EpubService.#loadChapters(metadata.documentId)
        const jepub = new jEpub()

        jepub.init({
            i18n: locale,
            title: metadata.title,
            author: metadata.author ?? 'Adam Kurzawa',
            publisher: 'Adam Kurzawa',
            description: metadata.description ?? metadata.title,
            tags: metadata.tags ?? []
        })

        jepub.notes('Notes')

        chapters.forEach((chapter, index) => {
            const number = index + 1
            const title = metadata.chapterTitles?.[index]
            jepub.add(title ? `${chapterName} ${number} - ${title}` : `${chapterName} ${number}`, chapter)
        })

        return jepub.generate('blob')
    }
}
