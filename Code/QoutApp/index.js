/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { enableScreens } from 'react-native-screens';
import App from './App';
import { name as appName } from './app.json';

// تفعيل التحسينات الأصلية للتنقل (Native Screens)
enableScreens();

AppRegistry.registerComponent(appName, () => App);