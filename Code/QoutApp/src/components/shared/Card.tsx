import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Colors } from '../../utils/Colors';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  borderRadius?: number;
  padding?: number;
  hasShadow?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  style, 
  borderRadius = 24, 
  padding = 20, 
  hasShadow = true 
}) => {
  const isDark = useSettingsStore((state) => state.theme === 'dark');

  const cardBackgroundColor = isDark ? Colors.cream : Colors.white;

  return (
    <View style={[
      styles.card, 
      { 
        borderRadius: moderateScale(borderRadius), 
        padding: moderateScale(padding), 
        backgroundColor: cardBackgroundColor
      },
      hasShadow && styles.shadow,
      style 
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  shadow: {
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(12),
    // Android Shadow
    elevation: 3,
  },
});

export default Card;