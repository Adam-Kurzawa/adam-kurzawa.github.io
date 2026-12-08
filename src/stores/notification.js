import { defineStore } from 'pinia'

/** Jak długo powiadomienie zostaje na ekranie (ms). */
export const NOTIFICATION_DURATION = 5_000

export const useNotificationStore = defineStore('notification', {
    state: () => {
        return {
            notifications: []
        }
    },
    getters: {
        getNotifications: (state) => state.notifications
    },
    actions: {
        push(type, msg) {
            const notification = { value: msg, type, id: crypto.randomUUID() }
            this.notifications.push(notification)
            setTimeout(() => this.dismiss(notification.id), NOTIFICATION_DURATION)
        },
        dismiss(id) {
            this.notifications = this.notifications.filter(n => n.id !== id)
        },
        success(msg) { this.push('success', msg) },
        warning(msg) { this.push('warning', msg) },
        error(msg) { this.push('error', msg) },
        info(msg) { this.push('info', msg) }
    }
})
