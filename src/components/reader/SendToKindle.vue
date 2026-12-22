<script setup>
import { useTranslation } from '@/utils/useTranslation'
import { computed, onMounted, ref } from 'vue'
import { AlternataClient } from '@/utils/AlternataClient.js'
import Altcha from './../Altcha.vue'
import { useCookies } from '@vueuse/integrations/useCookies'
import Modal from '../system/Modal.vue'
import Description from '../system/Description.vue'
import Input from '../system/Input.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'
import { useFeature } from '@/utils/useFeature'
import FeatureDisabled from '../system/FeatureDisabled.vue'
import SecondaryButton from '../system/SecondaryButton.vue'
import LinkIcon from '../icons/LinkIcon.vue'
import { useNotificationStore } from '@/stores/notification'

// Z tego adresu BFF wysyła pliki (APP_EMAIL_ACCOUNT).
const SENDER = 'the.alternata@gmail.com'
// Ustawienia Kindle wg pomocy Amazona. Adresu nadawcy nie da się przekazać w linku.
const AMAZON_SETTINGS = 'https://www.amazon.com/mn/dcw/myx.html/ref=kinw_myk_redirect#/home/settings/payment'

const props = defineProps([ 'metadata', 'visible' ])
const emit = defineEmits([ 'hide' ])

const t = useTranslation()
const cookies = useCookies()
const notificationStore = useNotificationStore()

const copied = ref(false)
const copySender = () => navigator.clipboard.writeText(SENDER)
	.then(() => {
		copied.value = true
		setTimeout(() => { copied.value = false }, 2000)
	})
	.catch(() => notificationStore.error(t('send-to-kindle.sender.copy-error')))

// Okno jest tworzone przy każdym otwarciu (v-if w ReaderBar), więc stan sprawdzamy przy montowaniu.
const { enabled: sendToKindleEnabled, refresh: refreshFeature } = useFeature('sendToKindle')
onMounted(refreshFeature)

const sendingToKindle = ref(false)
const showSendingConfirmation = ref(0)
const cancelSendingButtonDisabled = ref(false)
const okText = ref(t('story-card.send'))
const cancelText = ref(t('story-card.cancel'))
const kindleAddress = ref(cookies.get('kindle-address') ?? '')
const altcha = ref(null)
const sendToKindleButtonDisabled = ref(false)
const domain = computed(() => import.meta.env.PUBLIC_SEND_TO_KINDLE_DOMAIN)

const disableSendToKindleButton = computed(() => {
	const primaryDisabler = sendToKindleButtonDisabled.value

	if(primaryDisabler)
		return true
	else {
		const kindle = kindleAddress.value
		const token = altcha.value
		
		return kindle === undefined || kindle === null || kindle === '' || token === undefined || token === null
	}
})

const sendToKindle = (to) => AlternataClient.sendToKindle(props.metadata.documentId, to, altcha.value)

const onAltchaVerified = (token) => {
	altcha.value = token
}

const handleSendingToKindle = () => {
    if (!sendToKindleEnabled.value || sendingToKindle.value || disableSendToKindleButton.value)
        return

    sendingToKindle.value = true
    cancelSendingButtonDisabled.value = true
    okText.value = t('story-card.sending')
    // Skopiowany z Amazonu adres może mieć już domenę.
    kindleAddress.value = kindleAddress.value.split('@')[0].trim()
    const address = `${kindleAddress.value}@${domain.value}`
    cookies.set('kindle-address', kindleAddress.value, { path: '/' })

    sendToKindle(address)
		.then(x => {
			// Okno zostaje otwarte, żeby czytelnik zdążył przeczytać wskazówkę.
			showSendingConfirmation.value = 1
			okText.value = null
			cancelText.value = t('story-card.close')
			sendingToKindle.value = false
			cancelSendingButtonDisabled.value = false
		})
		.catch(e => {
			showSendingConfirmation.value = 2
			okText.value = t('story-card.send')
			cancelText.value = t('story-card.close')
			sendingToKindle.value = false
			sendToKindleButtonDisabled.value = true
			cancelSendingButtonDisabled.value = false

			setTimeout(() => {
				emit('hide')
				sendToKindleButtonDisabled.value = false
				showSendingConfirmation.value = 0
			}, 2000);
		})
}
</script>

<template>
	<Modal 
		v-if="props.visible" 
        :title="t('send-to-kindle.button')"
        :yes="okText"
        :no="cancelText"
        :visibility="props.visible"
        :yes-disabled="!sendToKindleEnabled || sendingToKindle || disableSendToKindleButton"
        @close="emit('hide')"
        @accept="handleSendingToKindle"
	>
		<div v-if="showSendingConfirmation === 1" class="success">
			<img :src="useStaticAsset('success.png')" />
			<p>{{ t('send-to-kindle.success') }}</p>
			<Description :value="t('send-to-kindle.success-hint')" class="text-center" />
		</div>
		<div v-else-if="showSendingConfirmation === 2" class="success">
			<img :src="useStaticAsset('failure.png')" />
			<p>{{ t('send-to-kindle.failure') }}</p>
		</div>
		<FeatureDisabled v-else-if="!sendToKindleEnabled" :value="t('send-to-kindle.disabled')" />
		<div v-else class="flex flex-col gap-8">
			<section class="flex flex-col gap-3">
				<div>
					<p class="!m-0 font-semibold text-slate-900 dark:text-white">{{ t('send-to-kindle.sender.title') }}</p>
					<Description :value="t('send-to-kindle.sender.description')" />
				</div>
				<div class="flex flex-wrap items-center justify-between gap-2 pl-4 pr-2 py-2 rounded-[0.5rem] border border-slate-200 dark:border-slate-800">
					<span class="select-all break-all text-slate-900 dark:text-white">{{ SENDER }}</span>
					<SecondaryButton :value="copied ? t('send-to-kindle.sender.copied') : t('send-to-kindle.sender.copy')" @click="copySender" aria-live="polite" class="dark:!bg-slate-800 dark:hover:!bg-slate-700" />
				</div>
				<SecondaryButton :value="t('send-to-kindle.sender.open')" :href="AMAZON_SETTINGS" target="_blank" rel="noopener noreferrer" class="group/link dark:!bg-slate-800 dark:hover:!bg-slate-700">
					<LinkIcon class="!text-current" />
				</SecondaryButton>
				<Description :value="t('send-to-kindle.sender.steps')" class="!text-base" />
				<Description :value="t('send-to-kindle.sender.other-store')" class="!text-base" />
			</section>
			<section class="flex flex-col gap-3">
				<div>
					<p class="!m-0 font-semibold text-slate-900 dark:text-white">{{ t('send-to-kindle.recipient.title') }}</p>
					<Description :value="t('send-to-kindle.recipient.description')" />
				</div>
				<Input type="text" v-model="kindleAddress" :placeholder="t('send-to-kindle.recipient.placeholder')" required>
					<template v-slot:postfix>
						<p class="text-slate-400 bg-slate-50 dark:bg-slate-900 !my-0 mx-4">@{{ domain }}</p>
					</template>
				</Input>
				<Altcha @verified="onAltchaVerified" />
			</section>
		</div>
	</Modal>
</template>

<style scoped>
.success {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
    flex-wrap: nowrap;
    width: 100%;
    align-items: center;
}

.success > img {
    width: 5rem;
    height: auto;
}
</style>