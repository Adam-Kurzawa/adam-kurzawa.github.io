<script setup>
import { onMounted, ref } from "vue";
import { addGtag, configure } from "vue-gtag";
import { useCookies } from '@vueuse/integrations/useCookies'
import { useTranslation } from '@/utils/useTranslation'
import Modal from "./system/Modal.vue"
import Description from "./system/Description.vue"
import { useStaticAsset } from "@/utils/useStaticAsset";

// Każda podstrona to osobne załadowanie, więc Google Analytics włączamy przy każdym wejściu,
// o ile użytkownik wcześniej zaakceptował cookies. vue-gtag domyślnie wyłącza automatyczną
// odsłonę (send_page_view: false), a routera tu nie ma, więc włączamy ją jawnie.
configure({
    tagId: import.meta.env.PUBLIC_GTAG_ID,
    initMode: 'manual',
    config: { send_page_view: true }
})

// Na stronie polityki prywatności okno się nie otwiera: prowadzi do niej link z tego okna.
const props = defineProps({ ask: { type: Boolean, default: true } })

const cookies = useCookies()
const t = useTranslation()
const cookieOptions = { path: '/', maxAge: 60 * 60 * 24 * 365 }

const open = ref(false)

onMounted(() => {
    const consent = cookies.get('cookies_consent')

    if (consent === 'accepted_all')
        addGtag()
    else if (props.ask && (consent === undefined || consent === null))
        open.value = true
})

const acceptAll = () => {
    cookies.set('cookies_consent', 'accepted_all', cookieOptions)
    addGtag()
    open.value = false
}

const rejectOptional = () => {
    cookies.set('cookies_consent', 'rejected_optional', cookieOptions)
    open.value = false
}
</script>

<template>
    <Modal 
        v-if="open" 
        title="Cookies"
        :yes="t('cookies.accept')"
        :no="t('cookies.reject')"
        :visibility="open"
        @close="rejectOptional"
        @accept="acceptAll"
    >
        <div class="center">
    		<img :src="useStaticAsset('mr_cookie.png')" alt="" />
        </div>
        <div class="flex flex-col gap-4">
            <Description :value="t('cookies.p1')" />
            <Description :value="t('cookies.p2')" />
            <p class="!m-0 text-base md:text-lg font-light leading-relaxed">
                <a href="/polityka-prywatnosci/" class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 [text-decoration-line:underline] underline-offset-4 transition-colors">{{ t('cookies.policy') }}</a>
            </p>
        </div>
    </Modal>
</template>

<style scoped>
.center {
    display: flex;
    flex-wrap: nowrap;
    flex-direction: row;
    justify-content: center;
}

img {
    width: 20rem;
    height: auto;
}

@media (max-width: 767px) {
    img {
        width: 11rem;
    }
}
</style>
