import './v4.css';
import { useLocalSearchParams, usePathname } from 'expo-router';
import { matchV4 } from '@/lib/v4paths';
import { COPY } from './kit/copy';
import { screens } from './registry';
import { NotFound4 } from './shell/NotFound4';
import { Shell } from './shell/Shell';

/* the v4 layer (one lazy chunk, loaded by src/app/v4/*): the path picks a screen from the registry, the shell frames it */
export default function App({ segments }: { segments: string[] }) {
  const pathname = usePathname();
  const { sort } = useLocalSearchParams<{ sort?: string }>();
  const match = matchV4(segments, { sort: typeof sort === 'string' ? sort : undefined });
  const def = match ? screens[match.key] : undefined;
  /* an unknown path is titled as the not-found page, not as Home */
  const title = def && match ? (typeof def.title === 'function' ? def.title(match.params) : def.title) : COPY.notFound;
  return (
    <Shell path={pathname} title={title} width={def?.width} scroll={def?.scroll}>
      {def && match ? <def.Screen params={match.params} path={pathname} /> : <NotFound4 />}
    </Shell>
  );
}
