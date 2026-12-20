import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/stacks/MainStack';
import { ROUTES } from '../../constants/routes';
import { getRegions } from '../../api';
import RegionCard, { Region } from '../../components/custom/regions/RegionCard';
import ScreenHeader from '../../components/shared/ScreenHeader';
import TabBar from '../../components/shared/TabBar';
import SearchInput from '../../components/shared/SearchInput';
import { useSettingsStore } from '../../store/useSettingsStore';
import AppBackground from '../../components/shared/AppBackground';
import { Colors } from '../../utils/Colors';
import { Font } from '../../../assets/fonts/Fonts';
import NoResultIcon from '../../../assets/icons/noResultIcon.svg';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, ROUTES.REGIONS>;

export default function RegionsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [regions, setRegions] = useState<Region[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { language, theme } = useSettingsStore();
  const isArabic = language === 'ar';
  const isDark = theme === 'dark';

  const titleColor = isDark ? '#FFFFFF' : Colors.gray[700];
  const subTitleColor = isDark ? '#A3A3A3' : Colors.gray[500];
  const accentColor = isDark ? Colors.softPeach : Colors.burgundy;
  
  const chipBgColor = isDark ? 'rgba(255, 255, 255, 0.05)' : Colors.white;
  const chipBorderColor = isDark ? 'rgba(255, 255, 255, 0.1)' : Colors.gray[200]; 

  const popularSearches = isArabic 
  ? ['منطقة نجد', 'منطقة الحجاز', 'منطقة عسير']
  : ['Najd Region', 'Hijaz Region', 'Asir Region'];
  
  useEffect(() => {
    getRegions()
      .then(data => setRegions(data.regions ?? []))
      .catch(() => setError('تعذّر تحميل المناطق، تحققي من اتصال السيرفر'))
      .finally(() => setLoading(false));
  }, []);

  const handleRegionPress = (region: Region) => {
    navigation.navigate(ROUTES.REGION_DISHES, {
      regionId: region.id,
      regionName: region.name_en,
      zoneName: region.zone_en,
      zoneNameAr: region.zone_ar,
    });
  };

  const filteredRegions = regions
    .filter(region => {
      const search = query.trim().toLowerCase();
      if (!search) return true;
      const regionMatched = [
        region.name_en,
        region.name_ar,
        region.zone_en,
        region.zone_ar,
      ]
        .filter(Boolean)
        .some(value => value.toLowerCase().includes(search));
      const dishMatched = (region.famous_dishes ?? [])
        .some(dish => dish.toLowerCase().includes(search));
      return regionMatched || dishMatched;
    })
    .sort((a, b) => (a.famous_dishes.length > 0 ? 0 : 1) - (b.famous_dishes.length > 0 ? 0 : 1));

  return (
    <AppBackground style={styles.container}>
      <ScreenHeader title={isArabic ? "المناطق السعودية" : "Saudi Regions"} showBackButton />

  {loading && (
    <View style={styles.centered}>
      <ActivityIndicator size="large" color={accentColor} />
    </View>
  )}

  {error && (
    <View style={styles.centered}>
      <Text style={[styles.errorText, { color: titleColor }]}>{error}</Text>
    </View>
  )}

  {!loading && !error && (
    <>
      <SearchInput
        value={query}
        onChangeText={setQuery}
        placeholder={isArabic ? 'ابحث عن منطقة أو طبق' : 'Search regions or dishes...'}
        onClear={() => setQuery('')}
      />
      {loading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={accentColor} />
        </View>
      )}

      {error && (
        <View style={styles.centered}>
          <Text style={[styles.errorText, { color: titleColor }]}>{error}</Text>
        </View>
      )}
      <FlatList
        data={filteredRegions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RegionCard region={item} onPress={handleRegionPress} isArabic={isArabic}/>
        )}
        ListEmptyComponent={
          query.trim().length > 0 ? (
            <View style={styles.noResultsWrapper}>
              <NoResultIcon width={moderateScale(200)} height={moderateScale(200)} />
              <Text style={[styles.noResultsTitle, { color: titleColor }]}>
                {isArabic ? 'لم يتم العثور على نتائج لبحثك' : 'No results found for your query'}
              </Text>
              <Text style={[styles.noResultsSubtitle, { color: subTitleColor }]}>
                {isArabic
                  ? 'جرّب البحث عن طبق أو منطقة أخرى ضمن دليل التراث السعودي'
                  : 'Try searching for another dish or region within our Saudi heritage guide.'}
              </Text>
              <Text style={[styles.popularSectionTitle, { color: accentColor }]}>
                {isArabic ? 'عمليات البحث الشائعة' : 'Popular searches'}
              </Text>
              <View style={styles.popularChipsRow}>
                {popularSearches.map(item => (
                  <View 
                    key={item} 
                    style={[styles.popularChip, { backgroundColor: chipBgColor, borderColor: chipBorderColor }]}
                  >
                    <Text style={[styles.popularChipText, { color: accentColor }]}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null
        }
        contentContainerStyle={styles.listContentWithBottom}
        showsVerticalScrollIndicator={false}
      />
    </>
  )}
      <TabBar />
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContentWithBottom: {
    paddingTop: verticalScale(8),   // تم تقليل المسافة العلوية لتقريب الكروت من صندوق البحث
    paddingBottom: verticalScale(100), 
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noResultsWrapper: {
    alignItems: 'center',
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(16),
    paddingBottom: verticalScale(100),
  },
  noResultsTitle: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(18),
    textAlign: 'center',
    marginTop: verticalScale(16),
    lineHeight: moderateScale(24),
  },
  noResultsSubtitle: {
    fontFamily: Font.PrimaryFont, // تم تغييره للخط العادي بدلاً من عريض لتناسق جمالي أفضل
    fontSize: moderateScale(14),
    textAlign: 'center',
    marginTop: verticalScale(8),
    lineHeight: moderateScale(22),
  },
  popularSectionTitle: {
    fontFamily: Font.PrimaryFontSemiBold,
    fontSize: moderateScale(13),
    letterSpacing: 1.1,
    marginTop: verticalScale(24),
    marginBottom: verticalScale(10),
  },
  popularChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: scale(8),
},
  popularChip: {
    borderWidth: 1,
    borderRadius: moderateScale(20),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(6),
  },
  popularChipText: {
    fontFamily: Font.PrimaryFontMedium,
    fontSize: moderateScale(13),
  },
  errorText: {
    fontFamily: Font.PrimaryFontBold,
    fontSize: moderateScale(15),
    textAlign: 'center',
    paddingHorizontal: scale(32),
    lineHeight: moderateScale(22),
  },
});