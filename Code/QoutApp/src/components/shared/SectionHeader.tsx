import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../utils/Colors';
import { LightTheme } from '../../constants/theme';
import { SvgProps } from 'react-native-svg';
import { useSettingsStore } from '../../store/useSettingsStore';
import SeeAllArrow from '../../../assets/icons/seeAllArrow.svg';
import { Font } from '../../../assets/fonts/Fonts';

interface SectionHeaderProps {
  title: string;
  Icon?: React.FC<SvgProps>;
  onPressSeeAll?: () => void;
  style?: ViewStyle;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  Icon,
  onPressSeeAll,
  style,
}) => {
  const { theme, language } = useSettingsStore();
  const isDark = theme === 'dark';
  const isArabic = language === 'ar';

  const titleColor = isDark ? '#FFFFFF' : Colors.gray[800];
  const accentColor = isDark ? '#EABE9F' : Colors.gold;

  return (
    <View style={[styles.container, style, { flexDirection: isArabic ? 'row-reverse' : 'row' }]}>
      <View style={[styles.titleWrapper, { flexDirection: isArabic ? 'row-reverse' : 'row' }]}>
        {Icon && (
          <View style={[styles.iconWrapper, isArabic ? { marginLeft: moderateScale(8) } : { marginRight: moderateScale(8) }]}>
            <Icon width={moderateScale(20)} height={moderateScale(20)} fill={accentColor} />
          </View>
        )}
        <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
      </View>

      {onPressSeeAll && (
        <TouchableOpacity 
          style={[styles.seeAllWrapper, { flexDirection: isArabic ? 'row-reverse' : 'row' }]} 
          onPress={onPressSeeAll}
          activeOpacity={0.6}
        >
          <Text style={[
            styles.seeAllText, 
            { color: accentColor },
            isArabic ? { marginLeft: moderateScale(4) } : { marginRight: moderateScale(4) }
          ]}>
            {isArabic ? 'عرض الكل' : 'See All'}
          </Text>
          
          <View style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }}>
            {/* 🎯 أبعاد سهم "عرض الكل" مستجيبة */}
            <SeeAllArrow width={moderateScale(12)} height={moderateScale(12)} fill={accentColor} style={styles.arrow} />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(16),
    width: '100%',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    // الهوامش أصبحت تدار داخل المكون بـ moderateScale
  },
  title: {
    fontSize: moderateScale(24), 
    fontFamily: Font.PrimaryFont,
    fontWeight: 'bold',
  },
  seeAllWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: moderateScale(14), // 👈 حجم النص الفرعي ديناميكي
    ...LightTheme.fonts.medium, 
  },
  arrow: {
    marginTop: verticalScale(2), 
  },
});

export default SectionHeader;