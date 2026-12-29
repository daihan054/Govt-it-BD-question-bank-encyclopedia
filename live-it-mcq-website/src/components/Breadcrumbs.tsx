import { Link, type Href } from 'expo-router';
import { Fragment } from 'react';
import { Text, View } from 'react-native';
import { crumbsOf, type CrumbCtx } from '@/lib/crumbs';

/* The path above every page (Home › MCQ Subject Care › C Programming › Output Tracing); every step is a blue link */
export function Breadcrumbs({ path, ctx }: { path: string; ctx?: CrumbCtx }) {
  const list = crumbsOf(path, ctx);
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
