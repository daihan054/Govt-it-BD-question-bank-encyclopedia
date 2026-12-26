import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Text } from 'react-native';
import { cn } from '@/components/cn';

/* app.css .chip / .chip.w as a link (routine and course pages) */
export function ChipLink({ href, children, count, written, onCard, testID = 'chip' }: {
  href: Href; children: ReactNode; count?: ReactNode; written?: boolean; onCard?: boolean; testID?: string;
}) {
  return (
    <Link href={href} testID={testID}
      className={cn('mb-1 mr-1 max-w-full rounded-lg border px-2 py-0.5 font-bn text-[0.78rem] leading-[1.35] [overflow-wrap:anywhere] hover:border-blue',
        written ? 'border-transparent bg-okbg text-ok' : cn('border-line text-blue', onCard ? 'bg-card' : 'bg-soft'))}>
      {children}
      {count !== undefined && count !== 0 && count !== '' && (
        <Text className="ml-[3px] font-bn text-[0.65rem] leading-[1.35] text-mut">{' '}{count}</Text>
      )}
    </Link>
  );
}

export function ChipText({ children, count, written }: { children: ReactNode; count?: ReactNode; written?: boolean }) {
  return (
    <Text className={cn('mb-1 mr-1 rounded-lg border px-2 py-0.5 font-bn text-[0.78rem] leading-[1.35]',
      written ? 'border-transparent bg-okbg text-ok' : 'border-line bg-soft text-blue')}>
      {children}
      {count !== undefined && <Text className="ml-[3px] font-bn text-[0.65rem] leading-[1.35] text-mut">{' '}{count}</Text>}
    </Text>
  );
}

export const topicHref = (t: string, s: string, written?: boolean): Href =>
  `/${written ? 'w' : 'topic'}/${t}${s ? '/' + encodeURIComponent(s) : ''}` as Href;
