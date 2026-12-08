<script setup>
import { useNotificationStore } from '@/stores/notification'
import Notification from './system/Notification.vue'

const notificationStore = useNotificationStore()
</script>

<template>
	<!-- Na telefonie na dole na całą szerokość, na większych ekranach w prawym dolnym rogu. -->
	<TransitionGroup tag="div" name="toast" aria-live="polite"
		class="fixed z-[1000] bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 flex flex-col items-stretch sm:items-end gap-3 pointer-events-none">
		<Notification v-for="notification in notificationStore.getNotifications"
			:key="notification.id"
			:type="notification.type"
			:value="notification.value"
			@close="notificationStore.dismiss(notification.id)" />
	</TransitionGroup>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
	transition: opacity 0.3s ease, transform 0.3s ease;
}

.toast-enter-from {
	opacity: 0;
	transform: translateY(1rem);
}

.toast-leave-to {
	opacity: 0;
	transform: translateX(1.5rem);
}

.toast-move {
	transition: transform 0.3s ease;
}

.toast-leave-active {
	position: absolute;
	right: 0;
	left: 0;
}

@media (min-width: 640px) {
	.toast-leave-active {
		left: auto;
	}
}
</style>
