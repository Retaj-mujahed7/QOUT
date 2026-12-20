import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, Linking } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';
import { Font } from '../../../../assets/fonts/Fonts';
import Card from '../../shared/Card';
import AppButton from '../../shared/AppButton';
import StarIcon from '../../../../assets/icons/starfilled.svg';
import LocationIcon from '../../../../assets/icons/location.svg';
import { useSettingsStore } from '../../../store/useSettingsStore';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.7; 

interface RestaurantCardProps {
  name: string;
  rating: number;
  imageUri: string;
  locationUrl?: string;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ 
  name, rating, imageUri, locationUrl 
}) => {
  const { theme, language } = useSettingsStore();
  const isDark = theme === 'dark';
  const isArabic = language === 'ar';

  const cardBg = isDark ? '#242424' : Colors.white;
  const borderColor = isDark ? '#3A3A3A' : Colors.softPeach;
  const nameColor = isDark ? Colors.white : Colors.gray[900];
  const ratingBg = isDark ? 'rgba(234, 190, 159, 0.2)' : 'rgba(191, 142, 60, 0.08)';
  const ratingTextColor = isDark ? '#FFFFFF' : Colors.gray[900];

  const handleOpenLocation = () => {
    if (locationUrl) {
      Linking.openURL(locationUrl).catch(err => console.error("Couldn't load page", err));
    }
  };

  return (
    <Card 
      style={[styles.card, { backgroundColor: cardBg, borderColor: borderColor }]} 
      borderRadius={20} 
      padding={0} 
      hasShadow={false}
    >
      <Image source={{ uri: imageUri }} resizeMode="cover" style={styles.image} />
      
      <View style={styles.contentContainer}>
        <View style={[styles.infoRow, { flexDirection:'row' }]}>
          <Text style={[styles.name, { 
            color: nameColor,
            marginRight: isArabic ? 0 : scale(15),
            marginLeft: isArabic ? scale(10) : 0,
          }]} numberOfLines={2}>{name}</Text>
          <View style={[styles.ratingBox, { 
            backgroundColor: ratingBg,
            flexDirection: isArabic ? 'row' : 'row-reverse'
          }]}>
            <StarIcon width={moderateScale(15)} height={moderateScale(15)} fill={isDark ? '#EABE9F' : Colors.gold} />
              <Text style={[styles.ratingText, { 
                color: ratingTextColor,
                marginLeft: isArabic ? 0 : scale(4),
                marginRight: isArabic ? scale(4) : 0,
              }]}>{Number(rating).toFixed(1)}</Text>
          </View>
        </View>

        <AppButton 
          title={isArabic ? 'الذهاب للموقع' : 'Go to Location'}
          onPress={handleOpenLocation} 
          variant="primary" 
          style={styles.button}
          textStyle={styles.buttonText}
          Icon={LocationIcon}
        />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginRight: scale(16),
    marginBottom: verticalScale(10),
    borderWidth: 1,
    overflow: 'hidden', 
  },
  contentContainer: {
    padding: moderateScale(12),
  },
  image: {
    width: '100%',
    height: 140, 
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    height: 50,
    marginBottom: verticalScale(15), 
  },
  name: {
    fontSize: moderateScale(16),
    fontFamily: Font.PrimaryFontMedium,
    flex: 1,
    marginRight: scale(15), 
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    borderRadius: 10,
  },
  ratingText: {
    fontSize: moderateScale(12),
    fontFamily: Font.PrimaryFontMedium,
    marginLeft: scale(4),
    lineHeight: moderateScale(15),
  },
  button: {
    height: 44, 
    borderRadius: 12,
  },
  buttonText: {
    fontSize: moderateScale(14),
    fontFamily: Font.PrimaryFontMedium,
    marginLeft: scale(4), 
  },
});

export default RestaurantCard;