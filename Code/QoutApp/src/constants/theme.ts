import { Colors } from '../utils/Colors';
import { Font } from '../../assets/fonts/Fonts';

const sharedFonts = {
  regular: {
    fontFamily: Font.PrimaryFont,
    fontWeight: '400' as const,
  },
  medium: {
    fontFamily: Font.PrimaryFontMedium,
    fontWeight: '500' as const,
  },
  bold: {
    fontFamily: Font.PrimaryFontBold,
    fontWeight: '700' as const,
  },
  heavy: {
    fontFamily: Font.PrimaryFontBold,
    fontWeight: '900' as const,
  },
};

export const LightTheme = {
  background: Colors.cream,
  card: Colors.white,
  text: Colors.gray[800],
  subText: Colors.gray[600],
  primary: Colors.burgundy,
  secondary: Colors.gold,
  border: Colors.gray[200],
  fonts: sharedFonts,
};

export const DarkTheme = {
  background: Colors.gray[900],
  card: Colors.gray[800],
  text: Colors.gray[50],
  subText: Colors.gray[300],
  primary: Colors.burgundy,
  secondary: Colors.gold,
  border: Colors.gray[700],
  fonts: sharedFonts,
};
