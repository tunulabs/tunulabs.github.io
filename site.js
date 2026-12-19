const root = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')
let mode, vi = false
try {
  mode = localStorage.getItem('theme')
  vi = localStorage.getItem('lang') === 'vi'
} catch {}
function save(key, value) {
  try { localStorage.setItem(key, value) } catch {}
}
function applyTheme() {
  root.dataset.theme = mode || (system.matches ? 'dark' : 'light')
}
applyTheme()
system.addEventListener('change', applyTheme)

document.addEventListener('DOMContentLoaded', () => {
  const language = document.querySelector('#language')
  const theme = document.querySelector('#theme')
  const title = document.title
  const strings = Array.from(document.querySelectorAll('[data-vi]'), el => [el, el.textContent])
  function render() {
    root.lang = vi ? 'vi' : 'en'
    document.title = vi ? 'Tunu Labs — ' + (document.querySelector('.policy') ? 'Chính sách quyền riêng tư' : 'Studio Android & Web độc lập') : title
    for (const [el, en] of strings) el.textContent = vi ? el.dataset.vi : en
    language.setAttribute('aria-label', vi ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese')
    theme.setAttribute('aria-label', vi ? 'Giao diện tối' : 'Dark mode')
    theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
  }
  language.onclick = () => {
    vi = !vi
    render()
    save('lang', root.lang)
  }
  theme.onclick = () => {
    mode = root.dataset.theme === 'dark' ? 'light' : 'dark'
    save('theme', mode)
    applyTheme()
    render()
  }
  system.addEventListener('change', render)
  render()
  document.querySelector('.tools').hidden = false
})

