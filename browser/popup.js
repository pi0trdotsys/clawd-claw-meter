// popup.js: the settings. Each change is saved at once and open tabs follow it.
import { WEB_DEFAULTS, webLang } from './web-logic.js'

const api = globalThis.browser ?? globalThis.chrome

const translate = setting => {
  const lang = webLang(setting, navigator.language)

  document.documentElement.lang = lang
  for (const node of document.querySelectorAll('[data-en]')) node.textContent = node.dataset[lang]
}

const start = async () => {
  const settings = await api.storage.local.get(WEB_DEFAULTS)

  translate(settings.language)
  for (const key of Object.keys(WEB_DEFAULTS)) {
    const input = document.getElementById(key)

    if (input.type === 'checkbox') input.checked = settings[key]
    else input.value = settings[key]
    input.addEventListener('change', () => {
      const value = input.type === 'checkbox' ? input.checked : input.value

      api.storage.local.set({ [key]: value })
      if (key === 'language') translate(value)
    })
  }
}

start()
