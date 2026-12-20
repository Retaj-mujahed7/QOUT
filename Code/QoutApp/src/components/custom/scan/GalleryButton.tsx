import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';
import GalleryIcon from '../../../../assets/icons/gallary.svg';

interface GalleryButtonProps {
  onPress: () => void;
}

const GalleryButton: React.FC<GalleryButtonProps> = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <GalleryIcon 
        width={moderateScale(30)} 
        height={moderateScale(30)} 
        fill={Colors.white} 
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: moderateScale(48),         
    height: moderateScale(48),      
    borderRadius: moderateScale(12),  
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GalleryButton;