export const signals = new EventTarget()

export const openChat = () => signals.dispatchEvent(new Event('chat'))
export const toast = (message: string) => signals.dispatchEvent(new CustomEvent('toast', { detail: message }))
