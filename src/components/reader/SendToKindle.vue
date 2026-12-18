<script setup>
import { useTranslation } from '@/utils/useTranslation'
import { computed, onMounted, ref } from 'vue'
import { EpubService } from '@/utils/EpubService.js'
import Altcha from './../Altcha.vue'
import { useCookies } from '@vueuse/integrations/useCookies'
import Modal from '../system/Modal.vue'
import Description from '../system/Description.vue'
import Input from '../system/Input.vue'
import { useStaticAsset } from '@/utils/useStaticAsset'
import { useFeature } from '@/utils/useFeature'
import FeatureDisabled from '../system/FeatureDisabled.vue'

const props = defineProps([ 'metadata', 'visible' ])
const emit = defineEmits([ 'hide' ])

const t = useTranslation()
const cookies = useCookies()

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

const sendToKindle = (to) => EpubService.sendAsEpub(props.metadata, t("reader.epub-chapter"), 'pl', to, altcha.value)

const onAltchaVerified = (token) => {
	altcha.value = token
}

const handleSendingToKindle = () => {
    if (!sendToKindleEnabled.value)
        return

    sendingToKindle.value = true
    cancelSendingButtonDisabled.value = true
    okText.value = t('story-card.sending')
    const address = `${kindleAddress.value}@${domain.value}`
    cookies.set('kindle-address', kindleAddress.value, { path: '/' })

    sendToKindle(address)
		.then(x => {
			showSendingConfirmation.value = 1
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
        :yes-disabled="!sendToKindleEnabled"
        @close="emit('hide')"
        @accept="handleSendingToKindle"
	>
		<div v-if="showSendingConfirmation === 1" class="success">
			<img :src="useStaticAsset('success.png')" />
			<p>Wysłano plik!</p>
		</div>
		<div v-else-if="showSendingConfirmation === 2" class="success">
			<img :src="useStaticAsset('failure.png')" />
			<p>Wystąpił błąd!</p>
		</div>
		<FeatureDisabled v-else-if="!sendToKindleEnabled" :value="t('send-to-kindle.disabled')" />
		<div v-else class="flex flex-col gap-4">
			<div>
				<Description :value="t('send-to-kindle.info.top')" />
				<Description :value="t('send-to-kindle.info.a')" class="pl-4" />
				<Description :value="`${t('send-to-kindle.info.b1')} (adam.kurzawa.70@gmail.com) ${t('send-to-kindle.info.b2')}`" class="pl-4" />
				<Description :value="t('send-to-kindle.info.bottom')" />
			</div>
			<Input type="text" v-model="kindleAddress" placeholder="Twój email" required>
				<template v-slot:postfix>
					<p class="text-slate-400 bg-slate-50 dark:bg-slate-900 !my-0 mx-4">@{{ domain }}</p>
				</template>
			</Input>
			<Altcha @verified="onAltchaVerified" />
		</div>
	</Modal>
	<!--:ok-button-props="{ disabled: disableSendToKindleButton }" :cancel-button-props="{ disabled: cancelSendingButtonDisabled }" :confirm-loading="sendingToKindle"-->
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