import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.originalidades.app',
  appName: 'Originalidades',
  webDir: 'out', // 👈 muy importante
    server: {
    androidScheme: 'https'
  }
};

export default config;
