import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor wraps the Vite web build (in `dist/`) into a native Android app.
// Portrait orientation is enforced natively in AndroidManifest.xml after
// `npx cap add android`; this config points Capacitor at the built web assets.
const config: CapacitorConfig = {
  appId: 'com.kanchay.game',
  appName: 'Kanchay',
  webDir: 'dist',
  backgroundColor: '#1a120b',
  android: {
    // Keep the webview background dark to avoid white flashes on load.
    backgroundColor: '#1a120b',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#1a120b',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
  },
};

export default config;
