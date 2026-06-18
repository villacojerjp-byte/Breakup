import { Capacitor } from '@capacitor/core'
import { App as CapApp } from '@capacitor/app'
import { StatusBar, Style } from '@capacitor/status-bar'

/**
 * One-time native bootstrap. Safe to call on web — every call is guarded
 * by Capacitor.isNativePlatform() so it no-ops in the browser.
 */
export function initNative() {
  if (!Capacitor.isNativePlatform()) return

  // Dark UI -> light status bar content
  StatusBar.setStyle({ style: Style.Dark }).catch(() => {})
  if (Capacitor.getPlatform() === 'android') {
    StatusBar.setBackgroundColor({ color: '#0e0b1f' }).catch(() => {})
  }

  // Android hardware back button: exit from the home tab, otherwise go back.
  CapApp.addListener('backButton', ({ canGoBack }) => {
    const hash = window.location.hash
    const atRoot = hash === '' || hash === '#/' || hash === '#/home'
    if (atRoot || !canGoBack) {
      CapApp.exitApp()
    } else {
      window.history.back()
    }
  }).catch(() => {})
}
