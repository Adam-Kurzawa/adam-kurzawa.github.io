export class AlternataClient {
	static #host = import.meta.env.PUBLIC_ALTERNATA_BFF_HOST

	/** Przełączniki funkcji: `{ addComment, sendToKindle }`. */
	static getFeatures() {
		return fetch(`${this.#host}/features`, { cache: 'no-store' })
			.then(response => response.ok ? response.json() : Promise.reject(response.status))
	}

	/** BFF wysyła na Kindle własny plik EPUB opowiadania; strona podaje tylko jego ID. */
	static sendToKindle(storyId, recipient, altchaToken) {
		return fetch(`${this.#host}/send-email`, {
			method: "POST",
			body: JSON.stringify({ storyId, recipient }),
			headers: {
				'Content-Type': 'application/json',
				'X-Altcha-Token': altchaToken,
				'X-Api-Key': import.meta.env.PUBLIC_ALTERNATA_API_KEY
			}
		})
		.catch(err => {
			console.error("Wystąpił błąd przy wysyłaniu: ", err)
			return Promise.reject("Client error")
		})
		.then(response => {
			if(response.ok) {
				console.log("Plik wysłany pomyślnie")
				return Promise.resolve()
			} else {
				console.error("Wystąpił błąd przy wysyłaniu: ", response.status)
				return Promise.reject("Wrong HTTP response")
			}
		})
    }

	static addComment(newComment, altchaToken) {
		return fetch(`${this.#host}/comments`, {
			method: "PUT",
			body: JSON.stringify(newComment),
			headers: {
				'Content-Type': 'application/json',
				'X-Altcha-Token': altchaToken,
				'X-Api-Key': import.meta.env.PUBLIC_ALTERNATA_API_KEY
			}
		})
		.catch(err => {
			console.error("Wystąpił błąd przy wysyłaniu: ", err)
			return Promise.reject("Client error")
		})
		.then(response => {
			const status = response.status

			if(status === 200) {
				console.log("Komentarz dodany pomyślnie")
				return Promise.resolve(true)
			} else if(status === 205) {
				console.log("Komentarz dodany do moderacji")
				return Promise.resolve(false)
			} else {
				console.error("Wystąpił błąd przy wysyłaniu: ", response.status)
				return Promise.reject("Wrong HTTP response")
			}
		})
	}

}