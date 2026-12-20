import React from 'react';
import { NavigationContainer, NavigatorScreenParams} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import SplashScreen from '../../screens/auth/SplashScreen';
import ScanScreen from '../../screens/scan/ScanScreen';
import DishDetailScreen from '../../screens/dish/DishDetailScreen';
import SettingsScreen from '../../screens/settings/SettingsScreen';
import NotFoundScreen from '../../screens/scan/NotFoundScreen';
import RegionsScreen from '../../screens/regions/RegionsScreen';
import RegionDishesScreen from '../../screens/regions/RegionDishesScreen';
import OnboardingScreen from '../../screens/onboarding/OnboardingScreen';

import { useSettingsStore } from '../../store/useSettingsStore';
import { LightTheme, DarkTheme } from '../../constants/theme';
import TabBar from '../../components/shared/TabBar';

import { ROUTES } from '../../constants/routes';

export type MainTabsParamList = {
  [ROUTES.SCAN]: { autoOpenGallery?: boolean } | undefined;
  RegionsStack: undefined;
  [ROUTES.SETTINGS]: undefined;
};

// 3. تحديث الـ RootStack ليستخدم التعريف الجديد
export type RootStackParamList = {
  [ROUTES.SPLASH]: undefined;
  [ROUTES.ONBOARDING]: undefined;
  MainTabs: NavigatorScreenParams<MainTabsParamList>; // 👈 الربط الصحيح
  [ROUTES.DISH_DETAIL]: { dishId?: string } | undefined;
  [ROUTES.SETTINGS]: undefined;
  [ROUTES.NOT_FOUND]: undefined;
  [ROUTES.REGIONS]: undefined;
  [ROUTES.REGION_DISHES]: { regionId: string; regionName: string; zoneName?: string; zoneNameAr?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();
const RegionsStack = createNativeStackNavigator();

function RegionsStackNavigator() {
  return (
    <RegionsStack.Navigator screenOptions={{ headerShown: false }}>
      <RegionsStack.Screen name={ROUTES.REGIONS} component={RegionsScreen} />
      <RegionsStack.Screen name={ROUTES.REGION_DISHES} component={RegionDishesScreen} />
    </RegionsStack.Navigator>
  );
}
function HomeTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
      initialRouteName={ROUTES.SCAN}
      backBehavior="history" // 👈 هذا السطر يحل مشكلة الذاكرة والرجوع للتاب السابق بدلاً من أول صفحة
    >
      <Tab.Screen name={ROUTES.SCAN} component={ScanScreen} />
      <Tab.Screen name="RegionsStack" component={RegionsStackNavigator} />
      <Tab.Screen name={ROUTES.SETTINGS} component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function MainStack() {
  const isDark = useSettingsStore((state) => state.theme === 'dark');

  const navigationTheme = {
    dark: isDark,
    fonts: isDark ? DarkTheme.fonts : LightTheme.fonts,
    colors: {
      primary: isDark ? DarkTheme.primary : LightTheme.primary,
      background: isDark ? DarkTheme.background : LightTheme.background,
      card: isDark ? DarkTheme.card : LightTheme.card,
      text: isDark ? DarkTheme.text : LightTheme.text,
      border: isDark ? DarkTheme.border : LightTheme.border,
      notification: isDark ? DarkTheme.secondary : LightTheme.secondary,
    },
  };

return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        {/* الشاشة الأولى دائماً هي الـ Splash */}
        <Stack.Navigator initialRouteName={ROUTES.SPLASH} screenOptions={{ headerShown: false }}>
          <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
          
          {/* 👈 أضفنا شاشة الـ Onboarding هنا */}
          <Stack.Screen name={ROUTES.ONBOARDING} component={OnboardingScreen} /> 
          
          <Stack.Screen name="MainTabs" component={HomeTabNavigator} />
          <Stack.Screen name={ROUTES.DISH_DETAIL} component={DishDetailScreen} />
          <Stack.Screen name={ROUTES.NOT_FOUND} component={NotFoundScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
