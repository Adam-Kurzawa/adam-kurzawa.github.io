<script setup>
import { onMounted, ref } from "vue";
import { addGtag, configure } from "vue-gtag";
import { useCookies } from '@vueuse/integrations/useCookies'
import { useTranslation } from '@/utils/useTranslation'
import Modal from "./system/Modal.vue"
import Description from "./system/Description.vue"
import { useStaticAsset } from "@/utils/useStaticAsset";

// Każda podstrona to osobne załadowanie, więc Google Analytics włączamy przy każdym wejściu,
// o ile użytkownik wcześniej zaakceptował cookies. Odsłonę strony gtag liczy sam.
configure({
    tagId: import.meta.env.PUBLIC_GTAG_ID,
    initMode: 'manual'
})

const cookies = useCookies()
const t = useTranslation()
const cookieOptions = { path: '/', maxAge: 60 * 60 * 24 * 365 }

const open = ref(false)

onMounted(() => {
    const consent = cookies.get('cookies_consent')

    if (consent === 'accepted_all')
        addGtag()
    else if (consent === undefined || consent === null)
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
    		<img :src="useStaticAsset('mr_cookie.png')" />
        </div>
        <Description :value="t('cookies.p1')" />
        <Description :value="t('cookies.p2')" />
        <Description :value="t('cookies.p3')" />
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
