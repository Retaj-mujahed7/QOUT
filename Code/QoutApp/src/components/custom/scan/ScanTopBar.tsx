import React from 'react';
import { View, StyleSheet, Image } from 'react-native'; // 🎯 استيراد Image
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

export default function ScanTopBar() {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../../../../assets/icons/logo.png')} 
        style={styles.logo}
        resizeMode="contain" // 👈 يحافظ على تناسق اللوجو ويمنع التشوّه
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(50),
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: 10,
    elevation: 10,
  },
logo: {
    width: moderateScale(70),
    height: moderateScale(70),
  },
});