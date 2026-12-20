import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/stacks/MainStack';
import { ROUTES } from '../../constants/routes';
import { getRegionDishes } from '../../api';
import Card from '../../components/shared/Card';
import AppBackground from '../../components/shared/AppBackground';
import ScreenHeader from '../../components/shared/ScreenHeader';
import TabBar from '../../components/shared/TabBar';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Colors } from '../../utils/Colors';
import { Font } from '../../../assets/fonts/Fonts';

import SeeAllArrow from '../../../assets/icons/seeAllArrow.svg';
import StarIcon from '../../../assets/icons/starfilled.svg';
import { useDishStore } from '../../store'; 

type RouteProps = RouteProp<RootStackParamList, ROUTES.REGION_DISHES>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, ROUTES.REGION_DISHES>;

interface Dish {
  id: string;
  name_en: string;
  name_ar: string;
  info_en?: string;
  info_ar?: string;
  history_en?: string;
  ingredients_en: string;
  image_url: string;
}

export default function RegionDishesScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { regionId, regionName, zoneName, zoneNameAr } = route.params;

  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

// 🎯 جلب الثيم واللغة
  const { language, theme } = useSettingsStore();
  const isArabic = language === 'ar';
  const isDark = theme === 'dark';

  // 🎨 الألوان الديناميكية للدارك واللايت مود
  const titleColor = isDark ? '#FFFFFF' : Colors.black;
  const descColor = isDark ? '#A3A3A3' : '#6B7280';
  const accentColor = isDark ? '#EABE9F' : Colors.burgundy;
  const cardBgColor = isDark ? '#262626' : Colors.white;

  const scannedDishIds = useDishStore((state) => state.scannedDishIds);

  useEffect(() => {
    getRegionDishes(regionId)
      .then(data => setDishes(data.dishes ?? []))
      .catch(() => setError(isArabic ? 'تعذّر تحميل أطباق المنطقة' : 'Failed to load region dishes'))
      .finally(() => setLoading(false));
  }, [regionId, isArabic]);

  const parseIngredients = (raw?: string): string[] => {
    if (!raw) return [];
    return raw.split(',').map(s => s.trim()).filter(Boolean);
  };

  const handleDishPress = (dishId: string) => {
    navigation.navigate(ROUTES.DISH_DETAIL, { dishId });
  };

  // 📝 دالة الـ render نظيفة تماماً ولا تخرق القوانين
  const renderDish = ({ item }: { item: Dish }) => {
    // نقرأ مباشرة من الـ state المستدعاة في الأعلى 🕵️‍♂️
    const isDiscovered = scannedDishIds.includes(item.id);
    
    const ingredients = parseIngredients(item.ingredients_en);
    const description = isArabic 
    ? (item.info_ar || item.history_en || '') 
    : (item.history_en || item.info_en || '');
    return (
      <Card 
        padding={0} 
        borderRadius={moderateScale(16)} // 👈 زوايا متجاوبة
        hasShadow 
        style={[styles.dishCard, isDiscovered && { borderWidth: 2, borderColor: Colors.gold }]}
      >
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image_url }} style={styles.dishImage} resizeMode="cover" />
          
        {isDiscovered && (
          <View style={[
            styles.discoveredBadge,
            isArabic 
              ? { left: scale(12), right: undefined } 
              : { right: scale(12), left: undefined },
          ]}>
            {isArabic ? (
              <>
                <Text style={styles.discoveredBadgeText}>مكتشف</Text>
                <StarIcon width={moderateScale(14)} height={moderateScale(14)} style={{ marginLeft: scale(4) }} />
              </>
            ) : (
              <>
                <StarIcon width={moderateScale(14)} height={moderateScale(14)} style={{ marginRight: scale(4) }} />
                <Text style={styles.discoveredBadgeText}>Discovered</Text>
              </>
            )}
          </View>
        )}
        </View>

        <View style={styles.dishContent}>
          <Text style={styles.dishName}>{item.name_en} <Text style={styles.dishNameAr}>({item.name_ar})</Text></Text>
          
          {description.length > 0 && (
            <View style={styles.descriptionContainer}>
              <Text style={styles.dishDescription} numberOfLines={3}>{description}</Text>
              <TouchableOpacity style={styles.readMoreRow} activeOpacity={0.7} onPress={() => handleDishPress(item.id)}>
                <Text style={styles.readMoreText}>{isArabic ? 'اقرأ المزيد' : 'Read more'}</Text>
                <View style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }}>
                  <SeeAllArrow width={moderateScale(16)} height={moderateScale(16)} fill={Colors.burgundy} />
                </View>
              </TouchableOpacity>
            </View>
          )}

          {ingredients.length > 0 && (
            <View style={styles.chipsRow}>
              {ingredients.slice(0, 4).map((ing, i) => (
                <View key={i} style={styles.chip}>
                  <Text style={styles.chipText}>{ing}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </Card>
    );
  };

return (
    <AppBackground style={styles.safe}>
        <ScreenHeader 
          title={isArabic ? (zoneNameAr ?? regionName) : (zoneName ?? `${regionName} Region`)} 
          showBackButton 
        />

      {loading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.burgundy} />
        </View>
      )}

      {error && (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

{!loading && !error && (
        <FlatList
          data={dishes}
          keyExtractor={item => item.id}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.heritageLabel}>
                {isArabic ? 'التراث الأصيل' : 'CULINARY HERITAGE'}
              </Text>
              <Text style={[styles.sectionTitle, { color: titleColor }]}>
                {isArabic ? 'أطباق\nالمنطقة' : 'Regional\nSpecialties'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyEmoji}>👩‍🍳🍽️</Text>
              <Text style={[styles.emptyTitle, { color: accentColor }]}>
                {isArabic ? 'المطبخ قيد التجهيز..' : 'Kitchen is prepping..'}
              </Text>
              <Text style={[styles.emptyText, { color: descColor }]}>
                {isArabic 
                  ? 'نعمل بحُب على توثيق وإضافة أشهر الأطباق لهذه المنطقة العريقة.. قريباً جداً ⏳' 
                  : 'We are lovingly documenting and adding the famous dishes of this region.. very soon ⏳'}
              </Text>
            </View>
          }
          renderItem={renderDish}
          contentContainerStyle={{ ...styles.listContent, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        />
      )}
      <TabBar /> 
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  errorText: {
    fontFamily: Font.PrimaryFontMedium,
    fontSize: 15,
    color: Colors.burgundy,
    textAlign: 'center',
  },
listHeader: {
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
  },
  heritageLabel: {
    fontFamily: Font.PrimaryFontMedium,
    fontSize: moderateScale(11),
    letterSpacing: 1.5,
    color: Colors.gold,
    marginBottom: verticalScale(3),
  },
  sectionTitle: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(32),
    color: Colors.black,
    lineHeight: moderateScale(38),
  },
  listContent: {
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(120), 
  },
  dishCard: {
    marginBottom: verticalScale(20),
    overflow: 'hidden',
  },
  dishImage: {
    width: '100%',
    height: verticalScale(140),
  },
  dishContent: {
  padding: moderateScale(17),  // 👈 غيّر لـ
  paddingHorizontal: moderateScale(17),
  paddingTop: verticalScale(1),     // فوق اسم الأكل
  paddingBottom: verticalScale(3),  // تحت اقرأ المزيد
},
  dishName: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(19),
    color: Colors.black,
    marginBottom: verticalScale(8),
  },
  dishNameAr: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(19),
    color: Colors.black,
  },
  imageContainer: {
    position: 'relative', 
    width: '100%',
    height: verticalScale(150),
  },
  discoveredBadge: {
    position: 'absolute',
    top: verticalScale(12), 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)', 
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20), 
  },
  discoveredBadgeText: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(12),
    color: Colors.burgundy, 
  },
  descriptionContainer: {
    marginBottom: verticalScale(10),
  },
  dishDescription: {
    fontFamily: Font.PrimaryFont,
    fontSize: moderateScale(14),
    color: '#6B7280',
    lineHeight: moderateScale(22),
    marginBottom: verticalScale(4),
  },
  readMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6),
    marginTop: verticalScale(2),
  },
  readMoreText: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(13),
    color: Colors.burgundy,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(8),
  },
  chip: {
    backgroundColor: Colors.cream,
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(7),
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: 'rgba(86,28,36,0.08)',
  },
  chipText: {
    fontFamily: Font.PrimaryFontMedium,
    fontSize: moderateScale(13),
    color: Colors.burgundy,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 150,
    paddingHorizontal: 30,
  },
  emptyEmoji: {
    fontSize: 50,
    marginBottom: 16,
  },
  emptyTitle: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: 20,
    color: Colors.burgundy,
    marginBottom: 12,
  },
  emptyText: {
      fontFamily: Font.PrimaryFontMedium,
      fontSize: 14, 
      textAlign: 'center', 
      lineHeight: 22 },
});