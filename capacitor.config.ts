import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.recovery.nocontact',
  appName: 'No Contact',
  webDir: 'dist',
  backgroundColor: '#0e0b1f',
  android: {
    backgroundColor: '#0e0b1f',
  },
  ios: {
    backgroundColor: '#0e0b1f',
    contentInset: 'always',
  },
}

export default config
