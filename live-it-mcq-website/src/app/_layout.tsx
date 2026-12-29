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
import { TopBar } from '@/components/TopBar';
import { AccountMenu } from '@/features/account/AccountMenu';
import { useCourseTab } from '@/features/course/gate';
import { SettingsForm } from '@/features/account/SettingsForm';
import { DialogHost } from '@/components/DialogHost';
import { isV4Path, setCurrentMode, setThemeSwitch } from '@/lib/uiMode';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { running, wRunning } from '@/state/session';
import { v3Redirect, V3_HOME, V3_LINKS } from '@/lib/v3paths';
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

function savedDark(): boolean {
  try { return Platform.OS === 'web' && !!window.localStorage.getItem(DARK_KEY); } catch { return false; }
}

function Shell() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const drawer = useSettingsDrawer();
  const router = useRouter();
  const pathname = usePathname();
  const closeDrawer = drawer.close;
  useEffect(() => { closeDrawer(); }, [pathname, closeDrawer]);
  const sync = useSync();
  const course = useCourseTab();
  /* /v4 pages bring their own shell (src/features/v4, lazy): no v3 top bar or path bar there */
  const v4 = isV4Path(pathname);
  setCurrentMode(v4 ? 'v4' : 'v3');
  useEffect(() => {
    if (Platform.OS === 'web' && !v4) document.title = TITLE;
  }, [pathname, v4]);
  useEffect(() => {
    const to = v3Redirect(pathname);
    if (to) router.replace(to as never);
  }, [pathname, router]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.lang = 'bn';
    const legacy = pathFromLegacyHash(window.location.hash);
    if (legacy === '/settings') {
      router.replace('/');
      drawer.open();
    } else if (legacy) router.replace(legacy as never);
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
    idle(() => { preloadMarkdown(); preloadOverlays(); });
  }, [router, drawer.open]);

  const toggleTheme = () => {
    const dark = colorScheme !== 'dark';
    setColorScheme(dark ? 'dark' : 'light');
    try { if (Platform.OS === 'web') window.localStorage.setItem(DARK_KEY, dark ? '1' : ''); } catch { /* private mode */ }
  };
  setThemeSwitch(toggleTheme);

  const account = sync.mode === 'static' ? <AccountMenu account={sync.account} /> : null;
  const onExam = pathname === '/exam' || pathname.startsWith('/v3/written/exam');
  const crumbCtx = onExam ? { mcqScope: running()?.scope ?? null, wExamId: wRunning()?.id ?? null } : undefined;

  return (
    <View className={`flex-1 bg-bg ${colorScheme === 'dark' ? 'dark' : ''}`}>
      {!v4 && (
        <TopBar onToggleTheme={toggleTheme} onOpenSettings={drawer.open} hideProfile={sync.account.signedIn}
          showCourse={course.show} showAdmin={course.admin} account={account}
          links={V3_LINKS(course.show, course.admin, !sync.account.signedIn) as never} logoHref={V3_HOME as never} />
      )}
      {!v4 && <Breadcrumbs path={pathname} ctx={crumbCtx} />}
      <View className="flex-1">
        <Slot />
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
