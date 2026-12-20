import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import BackButton from '../../components/shared/BackButton';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Font } from '../../utils/../../assets/fonts/Fonts';
import { Colors } from '../../utils/Colors';

interface ScreenHeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export default function ScreenHeader({
  title,
  showBackButton = true,
  onBackPress,
}: ScreenHeaderProps) {
  const navigation = useNavigation();
  const { theme } = useSettingsStore();
  const isDark = theme === 'dark';

  return (
    <View style={styles.header}>
      {showBackButton ? (
        <BackButton onPress={onBackPress || (() => navigation.goBack())} />
      ) : (
        <View style={styles.placeholder} />
      )}
      <Text style={[styles.headerTitle, { color: isDark ? Colors.white : Colors.gray[800] }]}>
        {title}
      </Text>
      <View style={styles.placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(24),
    marginTop: verticalScale(20),   
    marginBottom: verticalScale(35), 
  },
  headerTitle: {
    fontFamily: Font.PrimaryFontSemiBold,
    fontSize: moderateScale(25),    
  },
  placeholder: {
    width: moderateScale(44),        
  },
});