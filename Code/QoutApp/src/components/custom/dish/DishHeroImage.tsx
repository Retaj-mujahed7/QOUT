import React from 'react';
import { View, Image, StyleSheet, Dimensions, Platform } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '../../shared/BackButton';
import { useSettingsStore } from '../../../store/useSettingsStore';

const { width } = Dimensions.get('window');

interface DishHeroImageProps {
  uri: string;
  onBackPress?: () => void;
}

const DishHeroImage: React.FC<DishHeroImageProps> = ({ uri, onBackPress }) => {
  const { theme } = useSettingsStore();
  const isDark = theme === 'dark';
  const bgColor = isDark ? '#1a1a1a' : '#F5F5F5';
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Image source={{ uri }} style={styles.image} resizeMode="cover" />
      
      <View style={[styles.backButtonWrapper, { top: insets.top + verticalScale(10) }]}>
        <BackButton onPress={onBackPress} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: width * 0.85, 
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButtonWrapper: {
    position: 'absolute',
    left: scale(20),
    zIndex: 10,
  },
});

export default DishHeroImage;