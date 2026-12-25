import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, useColorScheme, View } from 'react-native';
import { PaperProvider, Text } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuth } from '../lib/authStore';
import { darkTheme, lightTheme } from '../lib/theme';

const queryClient = new QueryClient();

export default function RootLayout() {
  const systemScheme = useColorScheme();
  const [mounted, setMounted] = useState(Platform.OS !== 'web');

  const { session, loading, init } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    void init();
  }, [init]);

  // Web SSR/hydration-er somoy system theme mismatch atkanor jonno default 'light' rakha
  const activeScheme = Platform.OS === 'web' && !mounted ? 'light' : (systemScheme ?? 'light');
  const theme = activeScheme === 'dark' ? darkTheme : lightTheme;

  useEffect(() => {
    if (!mounted || loading) return;

    const inAuthGroup = segments[0] === '(auth)';
    if (!session && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (session && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [mounted, session, loading, segments, router]);

  const showSplash = Platform.OS === 'web' ? (!mounted || loading) : loading;

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <PaperProvider theme={theme}>
          <StatusBar style={activeScheme === 'dark' ? 'light' : 'dark'} />
          <Stack screenOptions={{ headerShown: false }} />

          {showSplash && (
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: '#0B2545',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text variant="displaySmall" style={{ color: '#fff', fontWeight: '700' }}>
                ChemLab <Text style={{ color: '#13A89E' }}>AI</Text>
              </Text>
              <ActivityIndicator color="#13A89E" style={{ marginTop: 20 }} />
            </View>
          )}
        </PaperProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}