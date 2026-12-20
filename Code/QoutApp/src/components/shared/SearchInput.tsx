import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import SearchIcon from '../../../assets/icons/searchIcon.svg';
import CancleIcon from '../../../assets/icons/cancle.svg';
import { Colors } from '../../utils/Colors';
import { Font } from '../../../assets/fonts/Fonts';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  style?: StyleProp<ViewStyle>;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChangeText,
  placeholder = 'Search regions or dishes...',
  onClear,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <SearchIcon width={moderateScale(20)} height={moderateScale(20)} fill={Colors.gray[600]} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.gray[500]}
        returnKeyType="search"
      />
      {value.length > 0 && onClear ? (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={onClear}
          activeOpacity={0.7}
        >
          <CancleIcon width={moderateScale(14)} height={moderateScale(14)} fill={Colors.gray[500]} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: moderateScale(32), 
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(5),
    height: verticalScale(48),
    marginHorizontal: scale(16),
    marginBottom: verticalScale(12),
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(10),
    elevation: 2,
  },
  input: {
    flex: 1,
    marginLeft: scale(10),
    fontSize: moderateScale(16),
    color: Colors.black,
    fontFamily: Font.PrimaryFontMedium,
  },
  clearButton: {
    marginLeft: scale(10),
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16), 
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
  },
});

export default SearchInput;