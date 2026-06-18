import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'
import { Capacitor } from '@capacitor/core'

const native = Capacitor.isNativePlatform()

export async function tap(style: ImpactStyle = ImpactStyle.Light) {
  try {
    if (native) {
      await Haptics.impact({ style })
    } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(style === ImpactStyle.Heavy ? 24 : 10)
    }
  } catch {
    /* haptics unavailable */
  }
}

export async function success() {
  try {
    if (native) {
      await Haptics.notification({ type: NotificationType.Success })
    } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([10, 40, 20])
    }
  } catch {
    /* ignore */
  }
}

export async function warn() {
  try {
    if (native) {
      await Haptics.notification({ type: NotificationType.Warning })
    } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([30, 30, 30])
    }
  } catch {
    /* ignore */
  }
}

export { ImpactStyle }
