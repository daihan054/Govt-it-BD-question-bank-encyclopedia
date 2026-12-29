import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Title } from '../kit/T';
import { Crumbs4 } from './Crumbs4';
import { useCrumbs4 } from './crumbs';

/* the top of every v4 page: the H1 (the only one on the page), an optional chip (question source) and actions, then the
   breadcrumb line */
export function PageHeader({ title, chip, actions, overline, crumbs = true, testID = 'v4-header' }: {
  title: string; chip?: ReactNode; actions?: ReactNode; overline?: ReactNode; crumbs?: boolean; testID?: string;
}) {
  const list = useCrumbs4();
  return (
    <View className="mb-4" testID={testID}>
      {overline}
      <View className="flex-row flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <Title level={1} testID="v4-h1" className="flex-shrink">{title}</Title>
        {actions ? <View className="flex-row items-center gap-2">{actions}</View> : null}
      </View>
      {chip ? <View className="mt-1 flex-row flex-wrap gap-2">{chip}</View> : null}
      {crumbs ? <Crumbs4 list={list} /> : null}
    </View>
  );
}
