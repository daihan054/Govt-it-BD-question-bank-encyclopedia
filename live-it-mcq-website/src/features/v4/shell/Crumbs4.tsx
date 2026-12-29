import { Link, type Href } from 'expo-router';
import { Fragment } from 'react';
import { ScrollView, View } from 'react-native';
import { COPY } from '../kit/copy';
import { T } from '../kit/T';
import type { Crumb } from '@/lib/crumbs';

/* the path as one line under the page heading (it scrolls sideways when long, it is not a fixed bar); every step is a link */
export function Crumbs4({ list }: { list: Crumb[] }) {
  if (list.length < 2) return null;
  return (
    <View role="navigation" aria-label={COPY.breadcrumb} testID="crumbs" className="-mx-1 mb-2">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="items-center">
        {list.map((c, i) => {
          const last = i === list.length - 1;
          return (
            <Fragment key={c.href + i}>
              {i > 0 && <T v="caption" tone="sub" aria-hidden>›</T>}
              <Link href={c.href as Href} testID="crumb" {...(last ? { 'aria-current': 'page' } as object : {})}
                className="min-h-[44px] min-w-[44px] items-center justify-center px-1.5 hover:underline">
                <T v="label" tone={last ? 'ink' : 'blue'} b={last} numberOfLines={1}>{c.label}</T>
              </Link>
            </Fragment>
          );
        })}
      </ScrollView>
    </View>
  );
}
