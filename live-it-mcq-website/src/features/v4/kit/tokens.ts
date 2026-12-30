import { useWindowDimensions } from 'react-native';

/* v4 design tokens (plan 2.3). Colours are CSS variables in src/global.css (bg card ink mut line blue soft ok okbg no nobg
   warn, plus sub raised focus warnbg scrim) and Tailwind names of the same words. */

/* 4-pt spacing scale */
export const SPACE = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48 } as const;

/* breakpoints: under 600 phone, 600-1023 tablet (phone layout), 1024 and up desktop (side navigation) */
export const BP = { tablet: 600, desktop: 1024 } as const;
export type Layout = 'phone' | 'tablet' | 'desktop';
export const layoutOf = (width: number): Layout => (width >= BP.desktop ? 'desktop' : width >= BP.tablet ? 'tablet' : 'phone');
export function useLayout(): Layout {
  return layoutOf(useWindowDimensions().width);
}
export const useDesktop = (): boolean => useLayout() === 'desktop';

/* minimum tap target */
export const TAP = 44;

/* fixed bars */
export const BAR = { top: 52, tabs: 56, examTop: 52, examBottom: 64, side: 248 } as const;

/* content widths (gutter included): `read` question cards and lists, `grid` dashboards, `doc` one long running text
   (a line over about 100 characters is hard to follow); tablets keep a 720 px column (lg is the desktop breakpoint, 1024) */
export const WIDTH = { read: 1120, grid: 1280, doc: 900 } as const;
export type PageWidth = 'read' | 'grid' | 'doc' | 'full';
export const widthClass = (w: PageWidth): string => (w === 'read' ? 'max-w-[720px] lg:max-w-read' : w === 'grid' ? 'max-w-grid' : w === 'doc' ? 'max-w-[720px] lg:max-w-doc' : '');

/* page gutter: 16 px on phone, 24 px on desktop */
export const gutter = (l: Layout): string => (l === 'desktop' ? 'px-6' : 'px-4');

/* radii: 8 controls, 12 cards, 16 sheets, 999 pills */
export const RADIUS = { control: 'rounded-lg', card: 'rounded-xl', sheet: 'rounded-2xl', pill: 'rounded-full' } as const;

/* elevation: e1 cards, e2 sticky bars, e3 sheets; in dark mode only the 1 px line border */
export const ELEV = {
  e0: '',
  e1: 'shadow-[0_1px_2px_rgba(20,30,60,0.06)] dark:shadow-none',
  e2: 'shadow-[0_2px_10px_rgba(20,30,60,0.08)] dark:shadow-none',
  e3: 'shadow-[0_8px_30px_rgba(20,30,60,0.16)] dark:shadow-none',
} as const;

/* type scale: size / line height (Noto Sans Bengali 400 and 700 only) */
export type TVariant = 'caption' | 'label' | 'body' | 'read' | 'titleS' | 'title' | 'h1' | 'display';
export const TYPE: Record<TVariant, { phone: string; desktop?: string }> = {
  caption: { phone: 'text-[13px] leading-[20px]' },
  label: { phone: 'text-[14px] leading-[22px]' },
  body: { phone: 'text-[16px] leading-[26px]' },
  read: { phone: 'text-[17px] leading-[30px]', desktop: 'text-[18px] leading-[32px]' },
  titleS: { phone: 'text-[18px] leading-[28px]' },
  title: { phone: 'text-[20px] leading-[30px]' },
  h1: { phone: 'text-[22px] leading-[32px]', desktop: 'text-[26px] leading-[36px]' },
  display: { phone: 'text-[32px] leading-[40px]' },
};
