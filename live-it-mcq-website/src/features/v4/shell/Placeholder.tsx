import { EmptyState } from '../kit/States';
import { COPY } from '../kit/copy';
import type { ScreenDef, ScreenProps } from './types';
import { PageHeader } from './PageHeader';
import { useCrumbs4 } from './crumbs';
import type { PageWidth } from '../kit/tokens';

/* a screen not built yet: the page header (H1 and breadcrumbs) and a note. Area agents replace these in their index.ts. */
export function placeholder(title: string, width: PageWidth = 'read'): ScreenDef {
  function Placeholder({ params }: ScreenProps) {
    const detail = Object.values(params).filter(Boolean).join(' › ');
    const list = useCrumbs4();
    return (
      <>
        <PageHeader title={list.length ? list[list.length - 1].label : title} />
        <EmptyState title={COPY.soon} note={detail || undefined} testID="v4-placeholder" />
      </>
    );
  }
  return { Screen: Placeholder, title, width };
}
