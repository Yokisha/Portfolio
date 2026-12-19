try {
  document.documentElement.dataset.theme = localStorage.getItem('colour-theme') === 'dark' ? 'dark' : 'light'
} catch {
  document.documentElement.dataset.theme = 'light'
}
