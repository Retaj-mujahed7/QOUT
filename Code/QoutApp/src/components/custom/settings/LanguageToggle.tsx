import { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';
import { Font } from '../../../../assets/fonts/Fonts';

interface LanguageToggleProps {
  isArabic: boolean;
  onToggle: () => void;
}

export default function LanguageToggle({ isArabic, onToggle }: LanguageToggleProps) { 
  const translateX = useRef(new Animated.Value(isArabic ? 1 : 0)).current;
  const segmentWidth = moderateScale(144) / 2; 

    useEffect(() => {
    Animated.spring(translateX, {
      toValue: isArabic ? 0 : segmentWidth - moderateScale(3),
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  }, [isArabic]);

  return (
    <View style={styles.container}>
      <Animated.View style={[
        styles.activeSlider,
        { transform: [{ translateX }] }
      ]} />
      <TouchableOpacity style={styles.segment} onPress={() => !isArabic && onToggle()} activeOpacity={0.8}>
        <Text style={[styles.text, isArabic && styles.activeText]}>العربية</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.segment} onPress={() => isArabic && onToggle()} activeOpacity={0.8}>
        <Text style={[styles.text, !isArabic && styles.activeText]}>English</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F3EBE2', 
    borderRadius: moderateScale(18),
    padding: moderateScale(3),       
    width: moderateScale(145),
    height: moderateScale(36),     
    alignItems: 'center',
    direction: 'ltr',
  },
  activeSlider: {
  position: 'absolute',
  left: moderateScale(3),
  width: '50%',
  height: '100%',
  backgroundColor: Colors.amber,
  borderRadius: moderateScale(15),
  zIndex: 0,
},
  segment: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(15),
    zIndex: 1,
  },
  activeSegment: {
    backgroundColor: Colors.amber, 
  },
  text: {
    fontFamily: Font.PrimaryFontSemiBold,
    fontSize: moderateScale(12),     
    color: Colors.gray[500], 
  },
  activeText: {
    color: Colors.white, 
    fontFamily: Font.PrimaryFontBold, 
  },
});