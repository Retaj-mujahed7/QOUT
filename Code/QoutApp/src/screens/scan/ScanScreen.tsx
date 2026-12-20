import React, { useState, useEffect } from 'react';
import { View, Image, Alert, ActivityIndicator, PermissionsAndroid, Platform, Linking, Text, StyleSheet } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

import { RootStackParamList } from '../../navigation/stacks/MainStack';
import { ROUTES } from '../../constants/routes';
import { useDishStore } from '../../store/useDishStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { predictDish } from '../../api';
import { Colors } from '../../utils/Colors';

import ScanTopBar from '../../components/custom/scan/ScanTopBar';
import ScanOverlay from '../../components/custom/scan/ScanOverlay';
import CaptureButton from '../../components/custom/scan/CaptureButton';
import GalleryButton from '../../components/custom/scan/GalleryButton';
import { Font } from '../../../assets/fonts/Fonts';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, ROUTES.SCAN>;

export default function ScanScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RootStackParamList, ROUTES.SCAN>>();
  
  const [analyzing, setAnalyzing] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const language = useSettingsStore((state) => state.language);
  const isArabic = language === 'ar';
  const { setCurrentDish, clearDish } = useDishStore();

  useEffect(() => {
    if (route.params?.autoOpenGallery) {
      navigation.setParams({ autoOpenGallery: undefined });
      openGallery();
    }
  }, [route.params?.autoOpenGallery]);

  const handleImage = async (response: any) => {
    if (response.didCancel || !response.assets || response.assets.length === 0) return;
    
    const asset = response.assets[0];
    const uri = asset.uri;
    const type = asset.type || 'image/jpeg';
    if (!uri) return;
    
    setImageLoaded(false);
    setPhotoUri(uri);
    setAnalyzing(true);
    console.log('✅ setAnalyzing(true) تم استدعاؤه');
    clearDish();
    
    try {
      const json = await predictDish(uri, type);
      
      if (json.dish) {
        setCurrentDish(json.dish);
        useDishStore.getState().addScannedDishId(json.dish.id);
        navigation.navigate(ROUTES.DISH_DETAIL);
        return;
      } else {
        navigation.navigate(ROUTES.NOT_FOUND);
        return;
      }
    } catch (error) {
      console.error('Backend connection error:', error);
      Alert.alert(
        isArabic ? 'خطأ في الاتصال' : 'Connection Error',
        isArabic ? 'تأكد من تشغيل السيرفر.' : 'Make sure the backend server is running.'
      );
    } finally {
      setAnalyzing(false);
      setPhotoUri(null);
    }
  };

  const openGallery = async () => {
    if (Platform.OS === 'android') {
      try {
        const permission = Platform.Version >= 33 
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES 
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

        const granted = await PermissionsAndroid.request(permission, {
          title: isArabic ? 'إذن الوصول للصور' : 'Gallery Permission',
          message: isArabic 
            ? 'يحتاج التطبيق الوصول لمعرض الصور لاختيار صور الأطباق.' 
            : 'App needs access to your gallery to pick dish photos.',
          buttonNeutral: isArabic ? 'اسألني لاحقاً' : 'Ask Me Later',
          buttonNegative: isArabic ? 'إلغاء' : 'Cancel',
          buttonPositive: isArabic ? 'موافق' : 'OK',
        });

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            isArabic ? 'تم رفض الإذن' : 'Permission Denied',
            isArabic ? 'لا يمكن فتح الاستوديو بدون صلاحية الوصول للصور.' : 'Gallery permission is required.'
          );
          return;
        }
      } catch (err) {
        console.warn('Error requesting gallery permission:', err);
        return;
      }
    }
    
    launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, handleImage);
  };

  const openCamera = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: isArabic ? 'إذن الكاميرا' : 'Camera Permission',
            message: isArabic 
              ? 'يحتاج التطبيق الوصول للكاميرا لتصوير الأطباق.' 
              : 'App needs access to your camera to scan dishes.',
            buttonNeutral: isArabic ? 'اسألني لاحقاً' : 'Ask Me Later',
            buttonNegative: isArabic ? 'إلغاء' : 'Cancel',
            buttonPositive: isArabic ? 'موافق' : 'OK',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            isArabic ? 'صلاحية الكاميرا مطلوبة' : 'Camera Permission Required',
            isArabic 
              ? 'يرجى السماح بالوصول للكاميرا من إعدادات التطبيق لتتمكن من المسح.' 
              : 'Please enable camera access in app settings to scan dishes.',
            [
              { text: isArabic ? 'إلغاء' : 'Cancel' },
              { text: isArabic ? 'الإعدادات' : 'Settings', onPress: () => Linking.openSettings() }
            ]
          );
          return;
        }
      } catch (err) {
        console.warn(err);
        return;
      }
    }

    launchCamera({ mediaType: 'photo', quality: 0.8 }, handleImage);
  };
console.log('🔴 analyzing state:', analyzing);
console.log('🟢 photoUri:', photoUri);
  return (
    <View style={styles.container}>
      {photoUri && (
        <Image 
          source={{ uri: photoUri }} 
          style={[styles.fullScreen, { zIndex: 2, elevation: 2 }]} 
          resizeMode="cover"
          onLoad={() => setImageLoaded(true)}
        />
      )}

      {/* الخلفية تختفي بس لما الصورة تكمل تحميلها */}
      {(!photoUri || !imageLoaded) && (
        <View style={[styles.fullScreen, { backgroundColor: '#1C1C1E', zIndex: 0, elevation: 0 }]} />
      )}
      
      {/* 3. scrim */}
      {analyzing && (
        <View style={styles.scrim} />
      )}

      {/* 4. ScanTopBar */}
      <ScanTopBar />

      {/* 5. المربع - الأعلى zIndex */}
      <ScanOverlay isAnalyzing={analyzing} />

      {/* 5. نص التعليمات */}
      {!analyzing && (
        <Text style={styles.instructionText}>
          {isArabic ? 'املأ المربع بالطبق للحصول على أدق نتيجة' : 'Fill the box with the dish for best results'}
        </Text>
      )}

      {/* 6. أزرار التحكم السفلى */}
      {!analyzing && (
        <View style={styles.bottomControls}>
          <View style={styles.sideAction}>
            <GalleryButton onPress={openGallery} />
          </View>

          <View style={styles.centerAction}>
            <CaptureButton onPress={openCamera} />
          </View>

          <View style={styles.sideAction} />
        </View>
      )}

      {/* 7. مؤشر التحميل الدوار */}
      {analyzing && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.white} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  fullScreen: {
      ...StyleSheet.absoluteFillObject,
      width: '100%',  // 👈 إجبار العرض الكامل في أندرويد للصور المحلية
      height: '100%', // 👈 إجبار الارتفاع الكامل
    },
    scrim: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'hsla(0, 0%, 0%, 0.20)',
      zIndex: 20,     
      elevation: 20,

    },
  instructionText: {
    position: 'absolute',
    bottom: verticalScale(205),        
    alignSelf: 'center',
    color: '#FFF',
    fontSize: moderateScale(15), 
    fontFamily: Font.PrimaryFont,   
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: scale(18),      
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(20),
    overflow: 'hidden',
  },
  bottomControls: {
    position: 'absolute',
    bottom: verticalScale(110),
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(45),
  },
  sideAction: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerAction: {
    flex: 1,
    alignItems: 'center',
  },
  loadingContainer: {
    position: 'absolute',
    bottom: verticalScale(220),
    alignSelf: 'center',
    alignItems: 'center',
  },
});