import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../utils/Colors';
import { SvgProps } from 'react-native-svg';
import { Font } from '../../../assets/fonts/Fonts';
import RightArrow from '../../../assets/icons/seeAllArrow.svg';
import { useSettingsStore } from '../../store/useSettingsStore';

interface SettingRowProps {
  label: string;
  Icon: React.FC<SvgProps>;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  style?: ViewStyle;
  iconBgColor?: string;
  iconColor?: string;
}

const SettingRow: React.FC<SettingRowProps> = ({
  label,
  Icon,
  onPress,
  rightElement,
  style,
  iconBgColor,
  iconColor,
}) => {
  const { language } = useSettingsStore();
  const isArabic = language === 'ar';

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.6}
    >
      <View style={styles.leftContent}>
        <View style={[styles.iconContainer, iconBgColor ? { backgroundColor: iconBgColor } : {}]}>
          <Icon width={moderateScale(22)} height={moderateScale(22)} fill={iconColor || Colors.gold} />
        </View>
          <Text style={styles.label}>
            {label}
          </Text>
      </View>

      <View style={styles.rightContent}>
        {rightElement ? (
          rightElement
        ) : (
          <RightArrow
            width={moderateScale(14)}
            height={moderateScale(14)}
            fill={Colors.gray[300]}
            style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(10),
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginEnd: scale(12),
  },
  iconContainer: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: moderateScale(23),
    backgroundColor: '#F8F3EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginEnd: scale(16),
  },
  label: {
    fontSize: moderateScale(15),
    color: '#1A130E',
    fontFamily: Font.PrimaryFontMedium,
    flexShrink: 1,
    flexWrap: 'wrap',
    fontWeight: 'normal',
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginEnd: scale(4),
  },
});

export default SettingRow;