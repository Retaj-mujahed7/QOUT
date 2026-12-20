import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../navigation/stacks/MainStack';
import { ROUTES } from '../../constants/routes';
import { Colors } from '../../utils/Colors';
import { Font } from '../../../assets/fonts/Fonts';
import { useSettingsStore } from '../../store/useSettingsStore';

import BackButton from '../../components/shared/BackButton';
import AppButton from '../../components/shared/AppButton';
import Card from '../../components/shared/Card';
import AppBackground from '../../components/shared/AppBackground';

import AgainIcon from '../../../assets/icons/again.svg';
import GalleryIcon from '../../../assets/icons/uploadFromGallery.svg';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, ROUTES.NOT_FOUND>;

export default function NotFoundScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const isDark = useSettingsStore((state) => state.theme === 'dark');

  const titleColor   = isDark ? '#FFFFFF' : (Colors.gray?.[900] || '#1A130E');
  const subtextColor = isDark ? '#A3A3A3' : (Colors.gray?.[600] || '#6B7280');

  const galleryIconColor = isDark ? Colors.amber : Colors.burgundy; 
  const againIconColor   = '#FFFFFF'; 

  return (
    <AppBackground>
      {/* Header */}
      <View style={styles.header}>
        <BackButton />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Card style={styles.illustrationCard} borderRadius={moderateScale(60)} padding={0}>
          <Image 
            source={require('../../../assets/images/DishNotRecognizedIllustration.png')} 
            style={styles.illustration}
            resizeMode="contain"
          />
        </Card>
        
        <Text style={[styles.title, { color: titleColor }]}>
          {t('notFound.title') || 'Dish not recognized'}
        </Text>
        <Text style={[styles.subtext, { color: subtextColor }]}>
          {t('notFound.subtext')}
        </Text>
      </View>

      {/* Bottom Buttons */}
      <View style={styles.footer}>
        <AppButton 
          title={t('notFound.tryAgain') || 'حاول مرة أخرى'} 
          onPress={() => navigation.navigate('MainTabs', { screen: ROUTES.SCAN })} 
          variant="primary"
          Icon={(props) => <AgainIcon {...props} color={againIconColor} fill={againIconColor} />}
        />
        <AppButton 
          title={t('notFound.fromGallery') || 'ارفع من الاستوديو'} 
          onPress={() => navigation.navigate('MainTabs', {
            screen: ROUTES.SCAN,
            params: { autoOpenGallery: true }
          })} 
          variant="outline"
          Icon={(props) => <GalleryIcon {...props} color={galleryIconColor} fill={galleryIconColor} />}
        />
      </View>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: scale(20),     
    paddingTop: verticalScale(10),  
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(40),     
  },
  illustrationCard: {
    width: moderateScale(280),     
    height: moderateScale(280),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(40), 
  },
  illustration: {
    width: '80%',
    height: '80%',
  },
  title: {
    fontSize: moderateScale(28),    
    fontFamily: Font.PrimaryFontSemiBold,
    textAlign: 'center',
    marginBottom: verticalScale(16),
  },
  subtext: {
    fontSize: moderateScale(16), 
    fontFamily: Font.PrimaryFont,
    textAlign: 'center',
    lineHeight: moderateScale(24), 
  },
  footer: {
    paddingHorizontal: scale(30), 
    paddingBottom: verticalScale(40), 
  },
});