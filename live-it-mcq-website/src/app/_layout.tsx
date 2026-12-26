import '../global.css';
import { NotoSansBengali_400Regular, NotoSansBengali_700Bold, useFonts } from '@expo-google-fonts/noto-sans-bengali';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Slot, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'nativewind';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { TopBar } from '@/components/TopBar';
import { pathFromLegacyHash } from '@/lib/legacyHash';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: Infinity, retry: 1 } } }));
  const [fontsLoaded] = useFonts({ NotoSansBengali_400Regular, NotoSansBengali_700Bold });
  const { colorScheme, setColorScheme } = useColorScheme();
  const router = useRouter();

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.lang = 'bn';
    document.title = 'Live IT Written & MCQ Test';
    const legacy = pathFromLegacyHash(window.location.hash);
    if (legacy) router.replace(legacy as never);
  }, [router]);

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <View className={`flex-1 bg-bg ${colorScheme === 'dark' ? 'dark' : ''}`}>
        <TopBar onToggleTheme={() => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')} />
        <ScrollView contentContainerClassName="w-full max-w-page self-center px-3.5 py-4 pb-24">
          <Slot />
        </ScrollView>
      </View>
    </QueryClientProvider>
  );
}
