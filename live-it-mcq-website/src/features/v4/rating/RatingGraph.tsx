import { memo, useMemo, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Platform, View } from 'react-native';
import { rankOf, type RatingStep } from '@/lib/rating';
import { graphSummary, keepInside, layoutGraph, nearestPoint, shortDate, stepTitle, type Graph, type GraphPoint } from '@/lib/ratingGraph';
import { T } from '../kit/T';
import { rankColor, signed } from './colors';
import { RankText } from './RankText';

const FONT = 'NotoSansBengali_400Regular, system-ui, sans-serif';
const TIP = 212;

/* everything that stays the same while the pointer moves, so 2000 steps do not redraw on every hover */
const Plot = memo(function Plot({ g, ratings, points, width }: { g: Graph; ratings: number[]; points: GraphPoint[]; width: number }) {
  const { left, right } = g.plot;
  const top = `Max ${ratings[g.max]}`;
  return (
    <g aria-hidden="true">
      {g.bands.map(b => <rect key={b.key} x={left} y={b.y} width={right - left} height={b.height} fill={rankColor(b.key, 0.14)} />)}
      {g.bands.map(b => <path key={b.key} d={`M${left} ${b.y + b.height}H${right}`} stroke={rankColor(b.key, 0.4)} strokeWidth={1} />)}
      {g.yLabels.map(l => <text key={l.key} x={left - 6} y={l.y + 4} textAnchor="end" fontSize={12} fontFamily={FONT} fill="rgb(var(--sub))">{l.value}</text>)}
      {g.dates.map(d => <text key={d.text} x={d.x} y={g.plot.bottom + 18} textAnchor="middle" fontSize={12} fontFamily={FONT} fill="rgb(var(--sub))">{d.text}</text>)}
      <path d={g.path} fill="none" stroke="rgb(var(--sub))" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      {/* an exam is a full dot, a day of memorizing a small ring */}
      {g.dots.map(i => i === g.max ? null : points[i - 1].kind === 'memo'
        ? <circle key={i} cx={g.x[i]} cy={g.y[i]} r={3} fill="rgb(var(--card))" stroke={rankColor(rankOf(ratings[i]).key)} strokeWidth={2} />
        : <circle key={i} cx={g.x[i]} cy={g.y[i]} r={4} fill={rankColor(rankOf(ratings[i]).key)} stroke="rgb(var(--card))" strokeWidth={1.5} />)}
      {/* the highest point: a ringed dot with its rating */}
      <circle cx={g.x[g.max]} cy={g.y[g.max]} r={8} fill="rgb(var(--card))" stroke={rankColor(rankOf(ratings[g.max]).key)} strokeWidth={2} />
      <circle cx={g.x[g.max]} cy={g.y[g.max]} r={4} fill={rankColor(rankOf(ratings[g.max]).key)} />
      <text x={keepInside(g.x[g.max], top, left, width)} y={g.y[g.max] - 13} textAnchor="middle" fontSize={12} fontWeight="bold" fontFamily={FONT} fill="rgb(var(--ink))">{top}</text>
    </g>
  );
});

/* the rating after every rated exam and day of memorizing over the rank bands, like the Codeforces graph; hover, tap or the
   arrow keys show a step */
export function RatingGraph({ steps, height = 220, testID = 'rating-graph' }: { steps: RatingStep[]; height?: number; testID?: string }) {
  const [width, setWidth] = useState(0);
  const [sel, setSel] = useState(0);
  /* only the keyboard speaks: a pointer moving over the graph would flood a screen reader */
  const [keys, setKeys] = useState(false);
  const { ratings, points } = useMemo(() => ({
    ratings: [0, ...steps.map(s => s.after)],
    points: steps.map((s): GraphPoint => ({ rating: s.after, at: s.at, kind: s.kind })),
  }), [steps]);
  const g = useMemo(() => (width && points.length ? layoutGraph(points, width, height) : null), [points, width, height]);
  if (!steps.length) return null;

  const n = steps.length;
  const at = sel <= n ? sel : 0;
  const pick = (i: number, byKey = false) => { setSel(i); setKeys(byKey); };
  const under = (e: PointerEvent<SVGSVGElement>) => (g ? nearestPoint(g, e.clientX - e.currentTarget.getBoundingClientRect().left) : 0);
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const to = e.key === 'ArrowLeft' ? (at ? Math.max(1, at - 1) : n) : e.key === 'ArrowRight' ? (at ? Math.min(n, at + 1) : 1)
      : e.key === 'Home' ? 1 : e.key === 'End' ? n : e.key === 'Escape' ? 0 : null;
    if (to === null) return;
    e.preventDefault();
    pick(to, true);
  };

  const cur = at ? steps[at - 1] : null;
  const tipWidth = Math.min(TIP, width);
  /* beside the point, on the side with room, and in the half of the plot the point is not in */
  const tip = g && at ? {
    left: g.x[at] + 14 + tipWidth <= width ? g.x[at] + 14 : Math.max(0, g.x[at] - 14 - tipWidth),
    ...(g.y[at] > (g.plot.top + g.plot.bottom) / 2 ? { top: 0 } : { bottom: height - g.plot.bottom + 4 }),
  } : null;

  return (
    <View testID={testID} className="w-full" style={{ height }} onLayout={e => setWidth(Math.floor(e.nativeEvent.layout.width))}>
      {g && Platform.OS === 'web' ? (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" tabIndex={0}
          aria-label={`${graphSummary(points)} Use the left and right arrow keys to go through the rating changes.`}
          style={{ display: 'block', touchAction: 'pan-y', cursor: 'crosshair' }}
          onPointerMove={e => pick(under(e))} onPointerDown={e => pick(under(e))}
          onPointerLeave={e => { if (e.pointerType === 'mouse') pick(0); }}
          onKeyDown={onKey} onBlur={() => pick(0)}>
          <Plot g={g} ratings={ratings} points={points} width={width} />
          {cur ? (
            <g aria-hidden="true">
              <path d={`M${g.x[at]} ${g.plot.top}V${g.plot.bottom}`} stroke="rgb(var(--sub))" strokeWidth={1} strokeDasharray="3 3" />
              <circle cx={g.x[at]} cy={g.y[at]} r={6} fill={rankColor(rankOf(cur.after).key)} stroke="rgb(var(--card))" strokeWidth={2} />
            </g>
          ) : null}
        </svg>
      ) : null}
      <View aria-live={keys ? 'polite' : 'off'} style={{ position: 'absolute', width: tipWidth, pointerEvents: 'none', ...(tip ?? { left: 0, top: 0 }) }}>
        {cur ? (
          <View testID="rating-graph-tip" className="rounded-lg border border-line bg-raised px-3 py-2 shadow-[0_2px_10px_rgba(20,30,60,0.12)] dark:shadow-none">
            <View className="flex-row items-baseline gap-2">
              <RankText rank={rankOf(cur.after).key} v="body" b>{cur.after}</RankText>
              <T v="label" b tone={cur.delta > 0 ? 'ok' : cur.delta < 0 ? 'no' : 'sub'}>{signed(cur.delta)}</T>
            </View>
            <T v="caption" numberOfLines={2}>{stepTitle(cur)}</T>
            <T v="caption" tone="sub">{shortDate(cur.at)}</T>
          </View>
        ) : null}
      </View>
    </View>
  );
}
