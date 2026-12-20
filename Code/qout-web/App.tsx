import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainStack from './src/navigation/stacks/MainStack';
import './src/languages';
import { useSettingsStore } from './src/store/useSettingsStore';
import { StatusBar, View, I18nManager } from 'react-native';
import BootSplash from 'react-native-bootsplash';

export default function App() {
  const isDark = useSettingsStore((state) => state.theme === 'dark');
  const language = useSettingsStore((state) => state.language);
  const isArabic = language === 'ar';

  useEffect(() => {
    I18nManager.forceRTL(isArabic);
  }, [isArabic]);

  useEffect(() => {
    BootSplash.hide({ fade: true })
      .catch((err) => console.log("BootSplash hide error:", err));
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={{ flex: 1, direction: isArabic ? 'rtl' : 'ltr' }}>
        <MainStack />
      </View>
    </SafeAreaProvider>
  );
}