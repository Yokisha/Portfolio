export const signals = new EventTarget()

export const openPalette = () => signals.dispatchEvent(new Event('palette'))
export const openChat = () => signals.dispatchEvent(new Event('chat'))
export const toast = (message: string) => signals.dispatchEvent(new CustomEvent('toast', { detail: message }))
