import React from 'react';
import { View, Text, StyleSheet, Switch, I18nManager, Linking } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import RNRestart from 'react-native-restart';

import { RootStackParamList } from '../../navigation/stacks/MainStack';
import { ROUTES } from '../../constants/routes';
import { useSettingsStore } from '../../store/useSettingsStore';
import { LightTheme, DarkTheme } from '../../constants/theme';
import { Font } from '../../../assets/fonts/Fonts';
import { Colors } from '../../utils/Colors';

import Card from '../../components/shared/Card';
import SettingRow from '../../components/shared/SettingRow';
import ScreenHeader from '../../components/shared/ScreenHeader';
import LanguageToggle from '../../components/custom/settings/LanguageToggle';
import i18n from '../../languages';
import AppBackground from '../../components/shared/AppBackground';

// Custom SVG Icons
import AboutQoutIcon from '../../../assets/icons/aboutQout.svg';
import ChangeLanguageIcon from '../../../assets/icons/changeLanguage.svg';
import HelpIcon from '../../../assets/icons/help.svg';
import ThemAppIcon from '../../../assets/icons/themApp.svg';

type SettingsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, ROUTES.SETTINGS>;

type Props = {
  navigation: SettingsScreenNavigationProp;
};

export default function SettingsScreen({ navigation }: Props) {
  const { theme, toggleTheme, language, setLanguage } = useSettingsStore();
  const { t } = useTranslation();

  const isDark = theme === 'dark';
  const currentTheme = isDark ? DarkTheme : LightTheme;
  const isArabic = language === 'ar';

  const sectionLabelColor = isDark ? Colors.softPeach : '#935431'; 
  const dividerColor = isDark ? Colors.gray?.[200] : Colors.gray?.[100];


  const handleLanguageToggle = async () => {
    const nextLang = language === 'en' ? 'ar' : 'en';
    await AsyncStorage.setItem('language', nextLang);
    i18n.changeLanguage(nextLang);
    I18nManager.forceRTL(nextLang === 'ar');
    setLanguage(nextLang);
  };

  return (
    <AppBackground style={styles.container}>
      <View style={styles.contentContainer}>
        <ScreenHeader title={t('settings.title')} showBackButton={true} />

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: sectionLabelColor }]}>{t('settings.preferences')}</Text>
          <Card style={styles.card} padding={0}>
            <SettingRow
              label={t('settings.changeLanguage')}
              Icon={ChangeLanguageIcon}
              iconBgColor="rgba(217, 136, 85, 0.12)" 
              iconColor="#D98855"
              rightElement={
                //<LanguageToggle isArabic={false} onToggle={() => {}} />
                <LanguageToggle 
                  isArabic={isArabic}                  
                  onToggle={handleLanguageToggle}    
                />
              }
            />            
            <View
              style={[styles.borderBottom, { borderBottomColor: dividerColor }]}
            />
            <SettingRow
              label={t('settings.appTheme')}
              Icon={ThemAppIcon}
              iconBgColor="rgba(94, 177, 130, 0.12)" 
              iconColor="#5EB182"
              rightElement={
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: '#EBE3DA', true: '#E3963E' }} 
                  thumbColor={'#ffffff'}
                  style={styles.switchStyle}
                />
              }
            />
          </Card>
        </View>

        {/* Others Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: sectionLabelColor }]}>{t('settings.others') || (isArabic ? 'أخرى' : 'Others')}</Text>
          <Card style={styles.card} padding={0}>
            <SettingRow
              label={t('settings.help')}
              Icon={HelpIcon}
              iconBgColor="rgba(77, 157, 236, 0.12)" 
              iconColor="#4D9DEC"
              onPress={() => {
                const email = 'qout.support@gmail.com';
                const subject = isArabic ? 'طلب مساعدة - تطبيق قوت' : 'Support Request - Qout App';
                const body = isArabic ? 'مرحباً فريق دعم قوت،\n\n' : 'Hello Qout Support Team,\n\n';
                
                const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                
                Linking.openURL(url).catch(err => {
                  Alert.alert(
                    isArabic ? 'تنبيه' : 'Notice',
                    isArabic ? 'لم يتم العثور على تطبيق بريد إلكتروني مثبت.' : 'No email app installed.'
                  );
                });
              }}
              style={[styles.borderBottom, { borderBottomColor: dividerColor }]}
            />

          <SettingRow
            label={isArabic ? 'حول قوت' : 'About Qout'}
            Icon={AboutQoutIcon}
            iconBgColor="rgba(158, 119, 95, 0.12)" 
            iconColor="#9E775F"
            onPress={() => Linking.openURL('https://qout-web.vercel.app/')}
          />
          </Card>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.versionText}>Version 1.0</Text>
        <Text style={styles.loveText}>صنع بكل حب من خريجة</Text>
      </View>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
  section: {
    marginBottom: verticalScale(30),  
    paddingHorizontal: scale(24),      
  },
  sectionLabel: {
    fontFamily: Font.PrimaryFontSemiBold,
    fontSize: moderateScale(20),      
    marginBottom: verticalScale(16),
    marginStart: scale(4),
    textTransform: 'capitalize',
  },
  card: {
    shadowColor: '#1A130E',
    shadowOffset: { width: 0, height: moderateScale(8) },
    shadowOpacity: 0.04,
    shadowRadius: moderateScale(16),
    elevation: 3,
  },
  borderBottom: {
    borderBottomWidth: 1,
  },
  switchStyle: {
    transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }], 
    marginEnd: scale(10),
  },
  footer: {
    position: 'absolute',
    bottom: verticalScale(115), 
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  versionText: {
    fontFamily: Font.PrimaryFontSemiBold,
    fontSize: moderateScale(15),
    color: 'rgba(138, 122, 110, 0.45)', 
  },
  loveText: {
    fontFamily: Font.PrimaryFontSemiBold, 
    fontSize: moderateScale(13), 
    color: 'rgba(138, 122, 110, 0.55)', 
  },
});