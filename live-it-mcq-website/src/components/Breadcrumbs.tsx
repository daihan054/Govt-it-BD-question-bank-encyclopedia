import { Link, type Href } from 'expo-router';
import { Fragment, useMemo } from 'react';
import { Text, View } from 'react-native';
import { useIndex } from '@/data/queries';
import type { DataIndex } from '@/data/types';
import { crumbsOf, type CrumbCtx, type DocKind } from '@/lib/crumbs';

/* a study document's title by kind and id, from index.json */
function titleLookup(index: DataIndex | undefined): CrumbCtx['docTitle'] {
  if (!index) return undefined;
  const maps: Record<DocKind, Map<string, string>> = {
    hn: new Map(index.handnotes.flatMap(g => g.docs.map(d => [d.id, d.title] as [string, string]))),
    sg: new Map(index.suggestions.map(s => [s.id, s.title] as [string, string])),
    vv: new Map(index.viva.items.map(v => [v.id, v.title] as [string, string])),
  };
  return (kind, id) => maps[kind].get(id);
}

/* The path above every page (Home › MCQ Subject Care › C Programming › Output Tracing); every step is a blue link */
export function Breadcrumbs({ path, ctx }: { path: string; ctx?: CrumbCtx }) {
  const index = useIndex().data;
  const docTitle = useMemo(() => titleLookup(index), [index]);
  const list = crumbsOf(path, { ...ctx, docTitle });
  if (!list.length) return null;
  return (
    <View testID="crumbs" role="navigation" aria-label="Breadcrumb" className="border-b border-line bg-bg">
      <View className="mx-auto w-full max-w-page flex-row flex-wrap items-center gap-x-1.5 gap-y-0.5 px-3.5 py-1.5">
        {list.map((c, i) => (
          <Fragment key={c.href + i}>
            {i > 0 && <Text className="font-bn text-[0.85rem] leading-[1.5] text-mut" aria-hidden>›</Text>}
            <Link href={c.href as Href} testID="crumb" {...(i === list.length - 1 ? { 'aria-current': 'page' } as object : {})}
              className={`font-bn text-[0.85rem] leading-[1.5] text-blue hover:underline ${i === list.length - 1 ? 'font-bold' : ''}`}>
              {c.label}
            </Link>
          </Fragment>
        ))}
      </View>
    </View>
  );
}
