import React from 'react';
import { StyleSheet, ViewStyle, StatusBar, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import { useSettingsStore } from '../../store/useSettingsStore';

interface AppBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function AppBackground({ children, style }: AppBackgroundProps) {
  const isDark = useSettingsStore((state) => state.theme === 'dark');
  const insets = useSafeAreaInsets();

  const gradientColors = isDark
    ? ['#141011', '#2e2e2e']        
    : ['#FFFFFF', '#FFF1E7'];         

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[styles.container, style]}
    >
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        translucent 
        backgroundColor="transparent"
      />
      
      <View style={[
        styles.innerContainer, 
        { 
          paddingTop: insets.top, 
          paddingBottom: insets.bottom,
          paddingHorizontal: moderateScale(0) 
        }
      ]}>
        {children}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1, 
  },
});