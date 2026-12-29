import { Link, type Href } from 'expo-router';
import { Fragment } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { COPY } from '../kit/copy';
import { Icon } from '../kit/Icon';
import { T } from '../kit/T';
import type { Crumb } from '@/lib/crumbs';

/* the path as one line under the page heading (it scrolls sideways when long, it is not a fixed bar); every step is a link.
   The first step's text lines up with the heading (-ml-1.5 undoes the link's px-1.5), and each › is an 18 px chevron
   centred on the row, not a small text glyph that sits on the baseline. */
export function Crumbs4({ list }: { list: Crumb[] }) {
  if (list.length < 2) return null;
  return (
    <View role="navigation" aria-label={COPY.breadcrumb} testID="crumbs" className="-ml-1.5 mb-2">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="items-center">
        {list.map((c, i) => {
          const last = i === list.length - 1;
          return (
            <Fragment key={c.href + i}>
              {i > 0 && <View aria-hidden className="h-[44px] items-center justify-center" testID="crumb-sep"><Icon name="chevron" size={18} tone="sub" strokeWidth={2.25} /></View>}
              <Link href={c.href as Href} asChild>
                <Pressable role="link" testID="crumb" {...(last ? { 'aria-current': 'page' } as object : {})}
                  className="group h-[44px] min-w-[44px] flex-row items-center justify-center px-1.5 web:cursor-pointer">
                  <T v="label" tone={last ? 'ink' : 'blue'} b={last} numberOfLines={1} className="group-hover:underline">{c.label}</T>
                </Pressable>
              </Link>
            </Fragment>
          );
        })}
      </ScrollView>
    </View>
  );
}
