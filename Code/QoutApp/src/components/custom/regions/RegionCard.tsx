import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Card from '../../shared/Card';
import { Colors } from '../../../utils/Colors';
import { Font } from '../../../../assets/fonts/Fonts';
import { useSettingsStore } from '../../../store/useSettingsStore';
import ComingSoonIcon from '../../../../assets/icons/timeOutlined.svg';

export interface Region {
  id: string;
  name_en: string;
  name_ar: string;
  zone_en: string;
  zone_ar: string;
  image_url: string;
  famous_dishes: string[];
}

interface RegionCardProps {
  region: Region;
  onPress: (region: Region) => void;
  isArabic?: boolean;
}

export default function RegionCard({ region, onPress, isArabic }: RegionCardProps) {
  const hasDishes = region.famous_dishes && region.famous_dishes.length > 0;
  const isDark = useSettingsStore((state) => state.theme === 'dark');
  const cardBgColor = isDark ? Colors.cream : Colors.white;
  const nameColor = isDark ? Colors.gray?.[900] : Colors.black;
  const labelColor = isDark ? Colors.gray?.[700] : Colors.gray?.[500];
  const comingSoonTextColor = isDark ? Colors.gray[600] : Colors.gray[500];
  const disabledOverlayColor = isDark ? 'rgba(0,0,0,0.40)' : 'rgba(255,255,255,0.35)';

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onPress(region)}
      style={styles.wrapper}
    >
      <View style={{ opacity: hasDishes ? 1 : 0.85 }}>
        <Card padding={0} borderRadius={moderateScale(16)} hasShadow backgroundColor="transparent">
          <View style={[styles.innerCard, { backgroundColor: cardBgColor }]}>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: region.image_url }}
                style={styles.image}
                resizeMode="cover"
              />
              <View style={styles.overlay}>
                <Text style={styles.zoneLabel}>
                  {isArabic ? region.zone_ar.toUpperCase() : region.zone_en.toUpperCase()}
                </Text>
                <Text style={styles.nameAr}>
                  {isArabic ? region.name_en : region.name_ar}
                </Text>
              </View>
              {!hasDishes && (
                <View style={[styles.disabledOverlay, { backgroundColor: disabledOverlayColor }]} />
              )}
            </View>

            <View style={styles.infoContainer}>
              <Text style={[styles.nameEn, { color: nameColor }]}>
                {isArabic ? region.name_ar : region.name_en}
              </Text>
              {hasDishes ? (
                <>
                  <Text style={[styles.dishesLabel, { color: labelColor }]}>
                    {isArabic ? 'أشهر الأطباق' : 'FAMOUS DISHES'}
                  </Text>
                  <View style={styles.chipsRow}>
                    {region.famous_dishes.slice(0, 3).map((dish, i) => (
                      <View key={i} style={styles.chip}>
                        <Text style={styles.chipText}>{dish}</Text>
                      </View>
                    ))}
                  </View>
                </>
              ) : (
              <View style={[styles.comingSoonContainer, { alignItems: isArabic ? 'flex-end' : 'flex-start' }]}>
                <View style={[styles.row, { flexDirection: isArabic ? 'row-reverse' : 'row' }]}>
                  <ComingSoonIcon
                    width={moderateScale(18)}
                    height={moderateScale(18)}
                    color={isDark ? Colors.gray[600] : Colors.gray[500]}
                  />
                  <Text style={[styles.comingSoonText, { color: comingSoonTextColor, marginHorizontal: scale(6) }]}>
                    {isArabic ? 'قريباً... سيتم إضافة أطباق هذه المنطقة' : 'Dishes coming soon...'}
                  </Text>
                </View>
              </View>
              )}
            </View>
          </View>
        </Card>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: scale(16),
    marginBottom: verticalScale(16),
  },
  innerCard: {
    borderRadius: moderateScale(16),
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: verticalScale(180),
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: 'rgba(0,0,0,0.30)',
    justifyContent: 'flex-end',
  },
  disabledOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  zoneLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: moderateScale(11),
    letterSpacing: 1.5,
    fontFamily: Font.PrimaryFontMedium,
    marginBottom: verticalScale(2),
  },
  nameAr: {
    color: Colors.white,
    fontSize: moderateScale(18),
    fontFamily: Font.PrimaryFontBold,
  },
  infoContainer: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(6),
  },
  nameEn: {
    fontSize: moderateScale(20),
    fontFamily: Font.PrimaryFontBold,
    color: Colors.black,
    marginBottom: verticalScale(5),
  },
  dishesLabel: {
    fontSize: moderateScale(12),
    letterSpacing: 1.5,
    fontFamily: Font.PrimaryFontMedium,
    marginBottom: verticalScale(8),
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(8),
  },
  chip: {
    backgroundColor: Colors.selection.light10,
    paddingHorizontal: scale(13),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(24),
    marginBottom: verticalScale(5),
  },
  chipText: {
    fontSize: moderateScale(12),
    fontFamily: Font.PrimaryFontMedium,
    color: Colors.selection.main,
  },
comingSoonContainer: {
  marginTop: verticalScale(4),
  marginBottom: verticalScale(8),
  alignItems: 'center',
  width: '100%',
  justifyContent: 'center',
},
  comingSoonText: {
    fontSize: moderateScale(13),
    fontFamily: Font.PrimaryFontMedium,
    color: '#6B7280',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%', 
  },
});