import { Preferences } from '@capacitor/preferences'
import { Capacitor } from '@capacitor/core'

/**
 * Storage abstraction. Uses Capacitor Preferences on native platforms
 * (persists through app restarts / OS) and falls back to localStorage
 * in the browser during development.
 */
const isNative = Capacitor.isNativePlatform()

export async function loadRaw(key: string): Promise<string | null> {
  if (isNative) {
    const { value } = await Preferences.get({ key })
    return value ?? null
  }
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export async function saveRaw(key: string, value: string): Promise<void> {
  if (isNative) {
    await Preferences.set({ key, value })
    return
  }
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore quota errors */
  }
}

export async function removeRaw(key: string): Promise<void> {
  if (isNative) {
    await Preferences.remove({ key })
    return
  }
  try {
    localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}
