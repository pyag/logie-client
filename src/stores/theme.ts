import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const THEME_STORAGE_KEY = 'app-theme'

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark'
}

function getSystemTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }

  return 'light'
}

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>('light')

  function applyTheme(theme: ThemeMode) {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme
    }
  }

  function initialize() {
    let savedTheme: string | null = null

    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    } catch {
      // Storage may be unavailable in private browsing or restricted environments.
    }

    mode.value = isThemeMode(savedTheme) ? savedTheme : getSystemTheme()
    applyTheme(mode.value)

    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode.value)
    } catch {
      // Keep the in-memory theme active even when it cannot be persisted.
    }
  }

  function setTheme(theme: ThemeMode) {
    mode.value = theme
    applyTheme(theme)

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Keep the in-memory theme active even when it cannot be persisted.
    }
  }

  return { mode, initialize, setTheme }
})
