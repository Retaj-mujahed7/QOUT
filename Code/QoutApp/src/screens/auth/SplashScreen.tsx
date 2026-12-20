import React, { useEffect } from 'react';
import { View, StyleSheet, Animated, I18nManager, Image, Dimensions } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BootSplash from 'react-native-bootsplash';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/stacks/MainStack';
import { useSettingsStore } from '../../store/useSettingsStore';
import i18n from '../../languages';
import { ROUTES } from '../../constants/routes';

const { width } = Dimensions.get('window');

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, ROUTES.SPLASH>;

type Props = {
  navigation: SplashScreenNavigationProp;
};

export default function SplashScreen({ navigation }: Props) {
  const { setTheme, setLanguage } = useSettingsStore();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

const loadSettings = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem('theme');
        const storedLang = await AsyncStorage.getItem('language');

        if (storedTheme === 'dark' || storedTheme === 'light') setTheme(storedTheme);
        if (storedLang === 'en' || storedLang === 'ar') {
          i18n.changeLanguage(storedLang);
          I18nManager.forceRTL(storedLang === 'ar');
          setLanguage(storedLang);
        }
      } catch (e) {
        console.error(e);
      } finally {
        await BootSplash.hide({ fade: true });
        
        // هنا التعديل المنطقي:
        setTimeout(async () => {
          const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
          
          if (hasSeenOnboarding === 'true') {
            navigation.replace(ROUTES.MAIN_TABS as any);
          } else {
            navigation.replace(ROUTES.ONBOARDING as any); // تأكدي أنك أضفتِ ROUTES.ONBOARDING في ملف ROUTES
          }
        }, 2000);
      }
    };

    loadSettings();
  }, [fadeAnim, navigation, setLanguage, setTheme]);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Animated.Image
          source={require('../../../assets/images/splashLogo.png')}
          style={[styles.logo, { opacity: fadeAnim }]}
          resizeMode="contain"
        />

        <Animated.Image
          source={require('../../../assets/images/splashTagline.png')}
          style={[styles.tagline, { opacity: fadeAnim }]}
          resizeMode="contain"
        />
      </View>

      <Image
        source={require('../../../assets/images/splashSadu.png')}
        style={styles.sadu}
        resizeMode="stretch"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#561c24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateY: verticalScale(-20) }], 
  },
  logo: {
    width: scale(250),         
    height: verticalScale(110), 
    marginBottom: verticalScale(1),
  },
  tagline: {
    width: scale(320),  
    height: verticalScale(40),   
  },
  sadu: {
    position: 'absolute',
    bottom: verticalScale(30), 
    width: '100%', 
    height: verticalScale(50),
  }
});