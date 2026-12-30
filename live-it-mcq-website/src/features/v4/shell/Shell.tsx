import { useEffect, useState, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { COPY } from '../kit/copy';
import { ToastHost } from '../kit/Toast';
import { BAR, useLayout, type PageWidth } from '../kit/tokens';
import { isV4Focus, tabOf, TAB_ROOTS } from '@/lib/v4paths';
import { useCrumbs4 } from './crumbs';
import { PageScroll } from './PageScroll';
import { SideNav } from './SideNav';
import { TabBar } from './TabBar';
import { TopBar4 } from './TopBar4';

/* the keyboard is open on a phone: a text field has focus (the tab bar steps aside) */
function useKeyboardOpen(enabled: boolean): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!enabled || Platform.OS !== 'web') return;
    const text = (t: EventTarget | null) => {
      const el = t as HTMLElement | null;
      return !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !/^(button|checkbox|radio|file|submit|range)$/i.test((el as HTMLInputElement).type)) || el.isContentEditable);
    };
    const onIn = (e: FocusEvent) => setOpen(text(e.target));
    const onOut = () => setOpen(false);
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => { document.removeEventListener('focusin', onIn); document.removeEventListener('focusout', onOut); };
  }, [enabled]);
  return enabled && open;
}

function focusMain() {
  if (Platform.OS !== 'web') return;
  const el = document.getElementById('v4-main');
  if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
}

/* the path the shell showed last. Kept outside the component: each navigation mounts a new shell, so a ref would see
   every page as the first one and focus would stay on the body. */
let shownPath: string | null = null;

/* after a navigation (not the first page of the visit) focus moves to the new page, unless the page has already put it
   inside itself (the search field) */
function focusAfterNav(path: string) {
  const before = shownPath;
  shownPath = path;
  if (before === null || before === path || Platform.OS !== 'web') return;
  const main = document.getElementById('v4-main');
  const at = document.activeElement;
  if (main && at && at !== document.body && main.contains(at)) return;
  focusMain();
}

/* the v4 frame: skip link, then phone / tablet (top bar, page, bottom tabs) or desktop (side navigation, page); focus
   routes (running exams) get the page only, the screen draws its ExamFrame. Sets the document title per page and moves
   focus to the page after a navigation. */
export function Shell({ path, title, width = 'read', scroll = 'page', children }: {
  path: string; title?: string; width?: PageWidth; scroll?: 'page' | 'own'; children: ReactNode;
}) {
  const layout = useLayout();
  const desk = layout === 'desktop';
  const focus = isV4Focus(path);
  const list = useCrumbs4(path);
  const pageTitle = (list.length ? list[list.length - 1].label : title) || COPY.nav.home;
  const up = TAB_ROOTS.includes(path) || list.length < 2 ? null : list[list.length - 2].href;
  const keyboard = useKeyboardOpen(!desk);

  useEffect(() => {
    if (Platform.OS === 'web') document.title = `${pageTitle} · ${COPY.site}`;
  }, [pageTitle]);
  useEffect(() => focusAfterNav(path), [path]);

  const page = scroll === 'own' || focus
    ? <View className="flex-1" role={focus ? undefined : 'main'} nativeID={focus ? undefined : 'v4-main'}>{children}</View>
    : <PageScroll width={width} key={path}><View role="main" nativeID="v4-main">{children}</View></PageScroll>;

  return (
    <View className="v4 flex-1 bg-bg" testID="v4-shell" {...{ dataSet: { layout } } as object}>
      {Platform.OS === 'web' ? (
        <a href="#v4-main" className="v4-skip" data-testid="v4-skip" onClick={e => { e.preventDefault(); focusMain(); }}
          style={{ background: 'rgb(var(--blue))', color: 'rgb(var(--onfill))', borderRadius: 8, padding: '12px 16px', fontWeight: 700, fontFamily: 'NotoSansBengali_400Regular, system-ui, sans-serif', textDecoration: 'none', display: 'inline-block' }}>
          {COPY.skip}
        </a>
      ) : null}
      {focus ? page : desk ? (
        <View className="flex-1 flex-row">
          <SideNav path={path} crumbs={list} />
          <View className="min-w-0 flex-1">{page}</View>
        </View>
      ) : (
        <View className="flex-1">
          <TopBar4 title={pageTitle} up={up} />
          <View className="flex-1">{page}</View>
          {!keyboard ? <TabBar tab={tabOf(path)} /> : null}
        </View>
      )}
      <ToastHost bottom={!desk && !focus && !keyboard ? BAR.tabs + 12 : 16} />
    </View>
  );
}
