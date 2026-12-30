import '../global.css';
import '@/components/motion.css';
import { NotoSansBengali_400Regular, NotoSansBengali_700Bold, useFonts } from '@expo-google-fonts/noto-sans-bengali';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Slot, usePathname, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'nativewind';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { GestureRoot } from '@/components/GestureRoot';
import { preloadMarkdown } from '@/components/Markdown';
import { preloadOverlays } from '@/components/Modal';
import { installPressFeedback } from '@/components/pressFeedback';
import { SettingsDrawer, SettingsDrawerProvider, useSettingsDrawer } from '@/components/SettingsDrawer';
import { SettingsForm } from '@/features/account/SettingsForm';
import { DialogHost } from '@/components/DialogHost';
import { isV4Path, setCurrentMode, setThemeSwitch } from '@/lib/uiMode';
import { mainRedirect } from '@/lib/v3paths';
import { pathFromLegacyHash } from '@/lib/legacyHash';
import { useSync } from '@/state/useSync';

SplashScreen.preventAutoHideAsync().catch(() => {});

function breakOutOfFrame(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || window.top === window.self) return false;
  try { (window.top as Window).location.href = window.location.href; } catch { return true; }
  return true;
}

const FRAMED = breakOutOfFrame();

const DARK_KEY = 'livemcq-dark';
const TITLE = 'Live IT Written & MCQ Test';
const FONTS = [{
  fontFamily: 'NotoSansBengali_400Regular',
  fontDefinitions: [{ path: NotoSansBengali_400Regular, weight: 400 }, { path: NotoSansBengali_700Bold, weight: 700 }],
}];

/* an old #/settings link opens the settings once it has landed on the v4 home. Kept outside the component: the layout
   mounts again when that first redirect lands, and a ref would forget it. */
let settingsAfterNav = false;

function savedDark(): boolean {
  try { return Platform.OS === 'web' && !!window.localStorage.getItem(DARK_KEY); } catch { return false; }
}

function Shell() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const drawer = useSettingsDrawer();
  const router = useRouter();
  const pathname = usePathname();
  const closeDrawer = drawer.close;
  const openDrawer = drawer.open;
  useEffect(() => {
    if (settingsAfterNav && isV4Path(pathname)) { settingsAfterNav = false; openDrawer(); } else closeDrawer();
  }, [pathname, closeDrawer, openDrawer]);
  useSync();
  /* v4 is the main site (ARCHITECTURE.md 14, cut-over): /v4 pages bring their own shell (src/features/v4, lazy), and
     every other path (the home '/', v3 and classic paths, old bookmarks) is replaced by its /v4 page. Until that
     replace lands nothing is drawn, so no v3 page flashes. */
  const v4 = isV4Path(pathname);
  setCurrentMode('v4');
  useEffect(() => {
    if (Platform.OS === 'web' && !v4) document.title = TITLE;
  }, [pathname, v4]);
  useEffect(() => {
    if (v4) return;
    /* an old #/... link is handled once, below; its target then comes back here */
    if (Platform.OS === 'web' && pathFromLegacyHash(window.location.hash)) return;
    router.replace(mainRedirect(pathname, Platform.OS === 'web' ? window.location.search : '') as never);
  }, [pathname, router, v4]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.lang = 'bn';
    const legacy = pathFromLegacyHash(window.location.hash);
    if (legacy === '/settings') {
      settingsAfterNav = true;
      router.replace('/v4' as never);
    } else if (legacy) router.replace(legacy as never); /* still encoded: the redirect above maps its decoded path to v4 */
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
    idle(() => { preloadMarkdown(); preloadOverlays(); });
  }, [router]);

  const toggleTheme = () => {
    const dark = colorScheme !== 'dark';
    setColorScheme(dark ? 'dark' : 'light');
    try { if (Platform.OS === 'web') window.localStorage.setItem(DARK_KEY, dark ? '1' : ''); } catch { /* private mode */ }
  };
  setThemeSwitch(toggleTheme);

  return (
    <View className={`flex-1 bg-bg ${colorScheme === 'dark' ? 'dark' : ''}`}>
      <View className="flex-1">
        {v4 ? <Slot /> : null}
      </View>
      <SettingsDrawer>
        <SettingsForm />
      </SettingsDrawer>
      <DialogHost />
    </View>
  );
}

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: Infinity, retry: 1 } } }));
  const [fontsLoaded] = useFonts(FONTS);
  const { setColorScheme } = useColorScheme();

  useEffect(() => { setColorScheme(savedDark() ? 'dark' : 'light'); }, [setColorScheme]);
  useEffect(() => installPressFeedback(), []);

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded]);

  if (FRAMED || !fontsLoaded) return null;

  return (
    <GestureRoot style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <SettingsDrawerProvider>
          <Shell />
        </SettingsDrawerProvider>
      </QueryClientProvider>
    </GestureRoot>
  );
}
