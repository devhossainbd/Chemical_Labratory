// ============================================================
// App-er rong (Navy Blue + White + Teal). Light ar Dark duto mode.
// ============================================================
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0B2545',        // Navy blue
    secondary: '#13A89E',      // Teal accent
    tertiary: '#13A89E',
    background: '#F4F7FA',
    surface: '#FFFFFF',
    primaryContainer: '#DCE6F2',
    secondaryContainer: '#D3F1EE',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#7FB0F0',
    secondary: '#2CC9BD',
    tertiary: '#2CC9BD',
    background: '#0A1628',
    surface: '#12233D',
    primaryContainer: '#1C3557',
    secondaryContainer: '#0F4A46',
  },
};