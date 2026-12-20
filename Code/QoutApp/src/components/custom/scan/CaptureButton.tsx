import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { Colors } from '../../../utils/Colors';

interface CaptureButtonProps {
  onPress: () => void;
  disabled?: boolean;
}

const CaptureButton: React.FC<CaptureButtonProps> = ({ onPress, disabled }) => {
  return (
    <TouchableOpacity
      style={styles.outerCircle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <View style={styles.innerCircle} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  outerCircle: {
    width: moderateScale(70),          
    height: moderateScale(70),         
    borderRadius: moderateScale(35),    
    borderWidth: moderateScale(3),      
    borderColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: moderateScale(55),
    height: moderateScale(55),
    borderRadius: moderateScale(30),   
    backgroundColor: Colors.gold, 
  },
});

export default CaptureButton;