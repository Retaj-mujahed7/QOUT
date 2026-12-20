import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

import { Colors } from '../../utils/Colors';
import { useSettingsStore } from '../../store/useSettingsStore';

import ScanOutline from '../../../assets/icons/ScanOutline.svg';
import ScanFilled from '../../../assets/icons/ScanFilled.svg';
import RegionsOutline from '../../../assets/icons/RegionsOutline.svg';
import RegionsFilled from '../../../assets/icons/RegionsFilled.svg';
import SettingsOutline from '../../../assets/icons/SettingsOutline.svg';
import SettingsFilled from '../../../assets/icons/SettingsFilled.svg';

import { ROUTES } from '../../constants/routes';

const TABS = [
  { 
    route: ROUTES.SCAN,     
    IconOutline: ScanOutline,    
    IconFilled: ScanFilled,
    baseSize: moderateScale(36),     
    activeSize: moderateScale(35)    
  },
  { 
    route: "RegionsStack",  
    IconOutline: RegionsOutline, 
    IconFilled: RegionsFilled,
    baseSize: moderateScale(37),     
    activeSize: moderateScale(36)       
  },
  { 
    route: ROUTES.SETTINGS, 
    IconOutline: SettingsOutline, 
    IconFilled: SettingsFilled,
    baseSize: moderateScale(30),     
    activeSize: moderateScale(31)    
  },
];

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

export default function TabBar({ state, descriptors, navigation }: TabBarProps) {
  const isDark = useSettingsStore((state) => state.theme === 'dark');

  const activeColor        = isDark ? Colors.amber: Colors.selection?.main;
  const inactiveColor      = isDark ? '#E0E0E0' : (Colors.gray?.[700] || '#524437'); 
  const barBackgroundColor = isDark ? 'rgba(30, 30, 30)' : 'white'; 

  return (
    <View style={styles.wrapper}>
      <View style={[styles.inner, { backgroundColor: barBackgroundColor }]}>
        
        {TABS.map(({ route: targetRoute, IconOutline, IconFilled, baseSize, activeSize }, index) => {
          const stateIndex = state?.index ?? -1;
          const currentTabRoute = state?.routes[stateIndex];
          
          let isActive = stateIndex === index;

          if (targetRoute === "RegionsStack" && isActive) {
            const nestedRouteName = currentTabRoute?.state?.routes[currentTabRoute.state?.index ?? 0]?.name;
            
            if (nestedRouteName === ROUTES.REGION_DISHES) {
              isActive = false;
            }
          }

          const CurrentIcon = isActive ? IconFilled : IconOutline;
          
          const handlePress = () => {
            if (state && navigation) {
              const event = navigation.emit({
                type: 'tabPress',
                target: targetRoute,
                canPreventDefault: true,
              });

              if (!isActive && !event.defaultPrevented) {
                navigation.navigate({ name: targetRoute, merge: true });
              }
            }
          };

          return (
            <TouchableOpacity
              key={targetRoute}
              style={styles.tab}
              onPress={handlePress} 
              activeOpacity={0.7}
            >
              {isActive && <View style={[styles.activeDot, { backgroundColor: activeColor }]} />}

              <CurrentIcon
                width={isActive ? activeSize : baseSize}  
                height={isActive ? activeSize : baseSize}
                color={isActive ? activeColor : inactiveColor} 
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: verticalScale(30), 
    alignSelf: 'center',
    width: '85%',
    maxWidth: scale(360),
    borderRadius: moderateScale(40),
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: moderateScale(6) },
    shadowOpacity: 0.04,
    shadowRadius: moderateScale(10),
    elevation: 3,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(28),        
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(5),
    borderRadius: moderateScale(40),
    overflow: 'hidden',    
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(44),
    position: 'relative',
  },
  activeDot: {
    position: 'absolute',
    top: verticalScale(-10), 
    width: moderateScale(12),
    height: moderateScale(12),
    borderRadius: moderateScale(6),  
  },
});