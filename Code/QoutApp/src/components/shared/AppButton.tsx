import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../utils/Colors';
import { LightTheme } from '../../constants/theme';
import { SvgProps } from 'react-native-svg';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Font } from '../../../assets/fonts/Fonts';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  Icon?: React.FC<SvgProps>;
  style?: ViewStyle;
  textStyle?: any;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  Icon,
  style,
  textStyle: customTextStyle,
}) => {
  const isPrimary = variant === 'primary';
  const isDark = useSettingsStore((state) => state.theme === 'dark');
  const isArabic = useSettingsStore((state) => state.language === 'ar');
  
  const primaryBgColor = isDark ? Colors.amber : Colors.burgundy;
  const outlineBorderColor = isDark ? Colors.amber : Colors.burgundy;
  const outlineTextColor = isDark ? Colors.amber : Colors.burgundy;

  const containerStyle = [
    styles.container,
    isPrimary 
      ? [styles.primaryContainer, { backgroundColor: primaryBgColor }]
      : [styles.outlineContainer, { borderColor: outlineBorderColor }],
    style,
  ];

  const textColor = isPrimary ? Colors.white : outlineTextColor;
  const textStyles = [styles.text, { color: textColor }];
  const iconColor = textColor;

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      activeOpacity={0.8}
    >
<View style={[styles.content, { flexDirection:'row' }]}>
  <Text style={[textStyles, customTextStyle]}>{title}</Text>
  {Icon && (
    <View style={styles.iconWrapper}>
      <Icon width={moderateScale(20)} height={moderateScale(20)} fill={iconColor} />
    </View>
  )}
</View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: verticalScale(45),    
    borderRadius: moderateScale(30),  
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginVertical: verticalScale(8),  
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryContainer: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(5),
    elevation: 5,
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
text: {
  fontSize: moderateScale(16),
  fontFamily: Font.PrimaryFontMedium, 
  fontWeight: 'normal',          
  },
  iconWrapper: {
    marginHorizontal: scale(10),           
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppButton;