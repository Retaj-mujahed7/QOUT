import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';
import { Font } from '../../../../assets/fonts/Fonts';
import Card from '../../shared/Card';
import { useSettingsStore } from '../../../store/useSettingsStore';

const { width } = Dimensions.get('window');

const CARD_WIDTH = (width - scale(60)) / 2; 

interface IngredientCardProps {
  name: string;
  description: string;
  imageUri: any; // Can be a URL or local require
}

const IngredientCard: React.FC<IngredientCardProps> = ({ name, description, imageUri }) => {
  const source = typeof imageUri === 'string' ? { uri: imageUri } : imageUri;

  const { theme } = useSettingsStore();
  const isDark = theme === 'dark';

  const cardBg = isDark ? '#242424' : Colors.white; 
  const cardBorder = isDark ? '#3A3A3A' : Colors.softPeach;
  const imageBg = isDark ? '#333333' : '#F9F9F9';
  const nameColor = isDark ? '#F4F4F5' : Colors.gray[900]; 
  const descColor = isDark ? '#A1A1AA' : Colors.gray[500]; 

  return (
      <Card 
        style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]} 
        borderRadius={moderateScale(16)} 
        padding={moderateScale(16)} 
        hasShadow={false}
      >
        <View style={[styles.imageContainer, { backgroundColor: imageBg }]}>
          <Image source={source} style={styles.image} />
        </View>
        <Text style={[styles.name, { color: nameColor }]} numberOfLines={1}>{name}</Text>
        <Text style={[styles.description, { color: descColor }]} numberOfLines={1}>{description}</Text>
      </Card>
    );
  };

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    alignItems: 'center',
    marginBottom: verticalScale(15),  
    borderWidth: 1,                
  },
  imageContainer: {
    width: moderateScale(56),        
    height: moderateScale(56),
    borderRadius: moderateScale(28),   
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: moderateScale(14),       
    fontFamily: Font.PrimaryFontMedium, 
    textAlign: 'center',
  },
  description: {
    fontSize: moderateScale(12),       
    fontFamily: Font.PrimaryFont,
    textAlign: 'center',
    marginTop: verticalScale(2),
  },
});

export default IngredientCard;