export const signals = new EventTarget()

export const openPalette = () => signals.dispatchEvent(new Event('palette'))
export const toast = (message: string) => signals.dispatchEvent(new CustomEvent('toast', { detail: message }))
