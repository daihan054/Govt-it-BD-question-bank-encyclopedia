import { useCallback } from 'react';
import { create } from 'zustand';
import { useSettingsDrawer } from '@/components/SettingsDrawer';
import { useCourseTab } from '@/features/course/gate';
import { switchTheme } from '@/lib/uiMode';
import { isDark } from '@/state/session';
import { signIn, signOut, useSyncStatus } from '@/state/useSync';

/* the theme as the root layout keeps it (livemcq-dark); the root layout's own switch does the change */
const useDark = create<{ dark: boolean }>(() => ({ dark: isDark() }));

/* what the shell's controls need: theme, settings drawer, account and course visibility (the same sources as the v3 bar) */
export function useShell() {
  const dark = useDark(s => s.dark);
  const drawer = useSettingsDrawer();
  const sync = useSyncStatus();
  const course = useCourseTab();
  const toggleTheme = useCallback(() => {
    switchTheme();
    useDark.setState({ dark: isDark() });
  }, []);
  return {
    dark, toggleTheme, openSettings: drawer.open,
    /* sign-in exists only on the static (Firebase) site, as in v3 */
    accountMode: sync.mode === 'static', account: sync.account, signIn, signOut,
    course: course.show, admin: course.admin,
  };
}
