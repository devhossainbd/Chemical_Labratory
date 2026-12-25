// ============================================================
// Bottom Navigation: Home, Search, AI Assistant, Documents, Profile
// ============================================================
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function TabsLayout() {
  const theme = useTheme();

  // Ekta helper: tab-er icon toiri korbe
  const icon = (name: any) => ({ color, size }: { color: string; size: number }) => (
    <Ionicons name={name} size={size} color={color} />
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.secondary,   // selected tab = teal
        tabBarStyle: { backgroundColor: theme.colors.surface, height: 62, paddingBottom: 8 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: icon('search') }} />
      <Tabs.Screen name="ai" options={{ title: 'AI Assistant', tabBarIcon: icon('sparkles') }} />
      <Tabs.Screen name="documents" options={{ title: 'Documents', tabBarIcon: icon('document-text') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person') }} />
    </Tabs>
  );
}