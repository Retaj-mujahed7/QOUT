import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useSettingsStore } from '../../../store/useSettingsStore';
import { Colors } from '../../../utils/Colors';
import { Font } from '../../../../assets/fonts/Fonts';

interface HeritageBadgeProps {
  text: string;
}

const HeritageBadge: React.FC<HeritageBadgeProps> = ({ text }) => {
  const { theme } = useSettingsStore();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#EABE9F' : Colors.gold;
  const bgColor = isDark ? 'rgba(234, 190, 159, 0.15)' : 'rgba(177, 112, 76, 0.12)';

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(12),      
    paddingVertical: verticalScale(4),  
    borderRadius: moderateScale(20),   
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: moderateScale(12),      
    fontFamily: Font.PrimaryFontMedium,
    letterSpacing: 0.5,
  },
});

export default HeritageBadge;