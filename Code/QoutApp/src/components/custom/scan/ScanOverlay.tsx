import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
// 🎯 استيراد دوال القياس
import { verticalScale, moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';

interface ScanOverlayProps {
  isAnalyzing?: boolean;
}

export default function ScanOverlay({ isAnalyzing }: ScanOverlayProps) {
  const scanAnim = useRef(new Animated.Value(0)).current;
  const viewfinderSize = moderateScale(260);

  useEffect(() => {
    if (isAnalyzing) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnim, {
            toValue: viewfinderSize,
            duration: 2000,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          Animated.timing(scanAnim, {
            toValue: 0,
            duration: 2000,
            easing: Easing.linear,
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      scanAnim.setValue(0);
      scanAnim.stopAnimation();
    }
  }, [isAnalyzing, viewfinderSize]);

  // 🎯 التعديل الأساسي: تم نقل التعليق هنا خارج الـ return لتجنب مشاكل الـ Syntax
  // خاصية pointerEvents="none" مُمررة الآن كـ Prop مباشرة للـ View ليعمل بشكل صحيح
  return (
    <View pointerEvents="none" style={styles.container}>
      <View style={[styles.viewfinder, { width: viewfinderSize, height: viewfinderSize }]}>
        {/* Four Corner Brackets */}
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />

        {/* Animated Scanning Line */}
        {isAnalyzing && (
          <Animated.View 
            style={[
              styles.scanningLine, 
              { transform: [{ translateY: scanAnim }] }
            ]} 
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingTop: verticalScale(190),
    zIndex: 10,
    elevation: 10,  
    direction: 'ltr',
  },
  viewfinder: {
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: moderateScale(40),          
    height: moderateScale(40),
    borderColor: Colors.white,
    borderWidth: moderateScale(4),  
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: moderateScale(20), 
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: moderateScale(20),
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: moderateScale(20),
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: moderateScale(20),
  },
  scanningLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: moderateScale(2),   
    backgroundColor: Colors.white,
    shadowColor: Colors.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: moderateScale(10),
    elevation: 5,
  },
});