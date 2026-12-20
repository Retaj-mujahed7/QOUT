// iOS Simulator   → http://127.0.0.1:8000
// Android Emulator → http://10.0.2.2:8000
// Production       → https://your-server.com
const PRODUCTION_URL = 'https://qout-production.up.railway.app'; 

export const BASE_URL = PRODUCTION_URL;

/* لوكال
export const BASE_URL = __DEV__ 
  ? (Platform.OS === 'android' ? 'http://10.0.2.2:8000' : 'http://127.0.0.1:8000')
  : PRODUCTION_URL;
*/