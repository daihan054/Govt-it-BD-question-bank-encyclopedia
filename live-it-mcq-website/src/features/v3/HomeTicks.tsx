import { useMcqSectionTicks } from './mcq/sectionTicks';
import { useWSectionTicks } from './written/sectionTicks';
import { SectionTiles, type Section } from './HomeTiles';

/* the ticks of the home page's section tiles: loaded after the first paint, so the tick logic and its data stay out of
   the first bundle */
function McqTicked() {
  const { care, read } = useMcqSectionTicks();
  return <SectionTiles section="mcq" care={care} read={read} />;
}

function WTicked() {
  const { care, read } = useWSectionTicks();
  return <SectionTiles section="w" care={care} read={read} />;
}

export default function Ticked({ section }: { section: Section }) {
  return section === 'mcq' ? <McqTicked /> : <WTicked />;
}
