import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';
import { Font } from '../../../../assets/fonts/Fonts';
import { useSettingsStore } from '../../../store/useSettingsStore';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface AllergenItemProps {
  type: string;
  description: string;
  imageUri?: string | null;
}

const AllergenItem: React.FC<AllergenItemProps> = ({ type, description, imageUri }) => {
  const { theme, language } = useSettingsStore();
  const isDark = theme === 'dark';
  const isArabic = language === 'ar';

  const containerBg = isDark ? 'rgba(251, 191, 36, 0.04)' : 'rgba(191, 142, 60, 0.05)';
  const borderColor = isDark ? '#3F3F46' : Colors.cream;
  const labelColor = isDark ? '#F4F4F5' : Colors.gray[900];
  const descColor = isDark ? '#A1A1AA' : Colors.gray[600];
  const iconBg = isDark ? 'rgba(251, 191, 36, 0.15)' : 'rgba(191, 142, 60, 0.1)';
  const iconColor = isDark ? '#FBBF24' : Colors.gold;

  return (
      <View style={[styles.container, {
          backgroundColor: containerBg,
          borderColor,
          flexDirection: isArabic ? 'row' : 'row-reverse'
      }]}>
      <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <Ionicons name="warning-outline" size={moderateScale(20)} color={iconColor} />
        )}
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.label, { color: labelColor }]}>
          {isArabic ? `يحتوي على ${type}` : `CONTAINS ${type.toUpperCase()}`}
        </Text>
        <Text style={[styles.description, { color: descColor}]}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(16),       
    borderRadius: moderateScale(16),  
    marginBottom: verticalScale(12),  
    borderWidth: 1,                    
  },
  iconContainer: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),   
    justifyContent: 'center',
    alignItems: 'center',
    marginEnd: scale(15),          
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: moderateScale(12),        
    fontFamily: Font.PrimaryFontMedium,
    letterSpacing: 0.5,                 
  },
  description: {
    fontSize: moderateScale(12),      
    fontFamily: Font.PrimaryFont,
    marginTop: verticalScale(2),       
    lineHeight: moderateScale(18),     
  },
});

export default AllergenItem;