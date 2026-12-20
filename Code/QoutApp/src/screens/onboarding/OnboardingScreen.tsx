import React, { useState, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Dimensions, 
  ImageBackground,
  SafeAreaView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppButton from '../../components/shared/AppButton'; //

const { width, height } = Dimensions.get('window');

// مسارات الصور (تأكدي من مطابقة الأسماء والامتدادات لملفاتك في مجلد assets)
const slides = [
  { id: '1', image: require('../../../assets/images/1mj.png') },
  { id: '2', image: require('../../../assets/images/2mj.png') },
  { id: '3', image: require('../../../assets/images/3mj.png') },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleFinish = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    navigation.replace('MainTabs');
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleFinish();
    }
  };

  const handleScroll = (e) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onMomentumScrollEnd={handleScroll}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ImageBackground source={item.image} style={styles.imageBackground} resizeMode="cover">
            {/* يمكنك إضافة طبقة شفافة هنا إذا أردتِ تغميق الصورة قليلاً لتوضيح الأزرار */}
            {/* <View style={styles.overlay} /> */}
          </ImageBackground>
        )}
      />
      
<SafeAreaView style={styles.overlayContainer}>
  
  {/* نقاط التنقل */}
  <View style={styles.indicatorContainer}>
    {slides.map((_, index) => (
      <View
        key={index}
        style={[
          styles.indicator,
          currentIndex === index ? styles.activeIndicator : styles.inactiveIndicator,
        ]}
      />
    ))}
  </View>

  {/* استخدام AppButton الخاص بك */}
  <AppButton
    title={currentIndex === slides.length - 1 ? 'ابدأ رحلتك' : 'التالي'}
    onPress={handleNext}
    variant="primary" // اختياري لأن الـ default هو primary
    style={styles.actionButton} // تمرير ستايل إضافي لضبط العرض إذا احتجتِ
  />

</SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000' 
  },
  imageBackground: { 
    width: width, 
    height: height, 
    justifyContent: 'flex-end' // يجعل العناصر بداخلها تنزل للأسفل
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)', // طبقة شفافة خفيفة جداً (اختياري)
  },
  overlayContainer: {
    position: 'absolute',
    bottom: 50, // رفع العناصر عن الحافة السفلية
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 5,
  },
  activeIndicator: {
    width: 24,
    backgroundColor: '#fff', // لون النقطة الفعالة
  },
  inactiveIndicator: {
    width: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.5)', // لون النقاط غير الفعالة
  },
  button: {
    backgroundColor: '#D98947', // لون مقترح يتناسب مع التراث (برتقالي/بني) مستوحى من صورك
    width: '90%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  actionButton: {
    width: '90%', // للتحكم بعرض الزر ليتناسب مع الشاشة
    marginBottom: 20, // إضافة مساحة بسيطة من الأسفل
  }
});