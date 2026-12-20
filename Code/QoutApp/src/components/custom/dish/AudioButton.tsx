import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { useSettingsStore } from '../../../store/useSettingsStore';
import { Colors } from '../../../utils/Colors';
import SoundIcon from '../../../../assets/icons/sound.svg';

interface AudioButtonProps {
  onPress: () => void;
  isPlaying?: boolean;
}

const AudioButton: React.FC<AudioButtonProps> = ({ onPress, isPlaying = false }) => {
  const { theme, language } = useSettingsStore();
  const isDark = theme === 'dark';
  const isArabic = language === 'ar';
  
  const animatedScale = useRef(new Animated.Value(1)).current;

  const iconColor = isDark ? Colors.cream : Colors.gold; 
  const bgColor = isDark ? 'rgba(243, 213, 192, 0.2)' : 'rgba(191, 142, 60, 0.1)'; 
  const bgPlayingColor = isDark ? 'rgba(243, 213, 192, 0.4)' : 'rgba(191, 142, 60, 0.25)'; 

  useEffect(() => {
    Animated.timing(animatedScale, {
      toValue: isPlaying ? 0.95 : 1,
      duration: 160,
      useNativeDriver: true,
    }).start();
  }, [isPlaying, animatedScale]);

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

  return (
    <AnimatedTouchable
      style={[
        styles.container, 
        { 
          transform: [{ scale: animatedScale }], 
          backgroundColor: isPlaying ? bgPlayingColor : bgColor 
        }
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <SoundIcon 
          width={moderateScale(16)} 
          height={moderateScale(16)} 
          fill={iconColor} 
          color={iconColor}
          style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }}
        />
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: moderateScale(35),
    height: moderateScale(35),
    borderRadius: moderateScale(18), // نصف القطر لتبقى دائرة مثالية
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AudioButton;