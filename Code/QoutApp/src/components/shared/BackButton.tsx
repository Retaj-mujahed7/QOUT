import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import ArrowIcon from '../../../assets/icons/arrow.svg';
import { Colors } from '../../utils/Colors';
import { useSettingsStore } from '../../store/useSettingsStore';

interface BackButtonProps {
  onPress?: () => void;
  style?: ViewStyle;
}

const BackButton: React.FC<BackButtonProps> = ({ onPress, style }) => {
  const navigation = useNavigation();
  const { theme, language } = useSettingsStore();
  const isDark = theme === 'dark';
  const isArabic = language === 'ar';

  const backgroundColor = Colors.white;
  const arrowColor = isDark ? '#453131' : (Colors.gray?.[800] || '#1A130E');

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }, style]}
      onPress={onPress || (() => navigation.goBack())}
      activeOpacity={0.7}
    >
      <ArrowIcon
        width={moderateScale(22)}
        height={moderateScale(22)}
        fill={arrowColor}
        // ✅ الأيقونة فقط تتقلب — الدائرة ما تتأثر
        style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: moderateScale(41),          
    height: moderateScale(41),         
    borderRadius: moderateScale(22),    
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(10),
    // Elevation for Android
    elevation: 4,
  },
});

export default BackButton;