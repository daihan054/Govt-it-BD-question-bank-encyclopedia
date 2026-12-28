import { Link } from 'expo-router';
import { Pressable } from 'react-native';
import { cn } from '@/components/cn';
import { Txt } from '@/components/Txt';
import { heatCls, type TopicMastery } from '@/lib/stats';

const HEAT = {
  h0: 'border-line bg-soft',
  h1: 'border-no bg-nobg',
  h2: 'border-warn bg-[#fff6e5] dark:bg-[#3a2e12]',
  h3: 'border-ok bg-okbg',
};

export function HeatCell({ t, name }: { t: TopicMastery; name: string }) {
  const cls = heatCls(t.acc);
  return (
    <Link href={`/topic/${t.topic}`} asChild>
      <Pressable testID={`hcell-${cls}`}
        className={cn('rounded-[10px] border px-3 py-2.5 transition-transform duration-100 active:scale-[0.985]', HEAT[cls])}>
        <Txt b size="text-[0.95rem]">{name}</Txt>
        <Txt size="text-[0.78rem]">{t.acc === null ? 'Not seen yet' : Math.round(t.acc * 100) + '% correct'}</Txt>
        <Txt size="text-[0.78rem]" tone="text-mut">{t.attempted}/{t.total} questions tried</Txt>
      </Pressable>
    </Link>
  );
}

export function WeakPill({ t, name }: { t: TopicMastery; name: string }) {
  return (
    <Link href={`/topic/${t.topic}`} testID="weak"
      className="rounded-[99px] bg-soft px-[9px] py-px font-bn text-[0.78rem] leading-[1.55] text-warn">
      {name} · {Math.round((t.acc as number) * 100)}%
    </Link>
  );
}
