import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { View } from 'react-native';
import { CUSTOM_MAX, clampCount, customTitle, pickCustom, type CustomPick } from '@/lib/customExam';
import { answeredByTopic } from '@/lib/exam';
import { perQSec } from '@/lib/settings';
import { useProgress, useSettings } from '@/state/store';
import { startExam } from '@/features/mcq/startExam';
import { ErrorState, Section, SkeletonCard, SourceChip, T, useLayout } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { CountPicker } from './CountPicker';
import { CX } from './copy';
import { SubjectPicker } from './SubjectPicker';
import { SummaryBar } from './SummaryBar';
import { useCustomDraft } from './useCustomDraft';
import { useMcqPools } from './useCustomPools';
import { useCustomSubjects } from './useCustomSubjects';

/* /v4/mcq/custom (testID v4-cx-mcq): PageHeader (CX.title.mcq, SourceChip mcq), intro, the three steps (SubjectPicker,
   CountPicker, SummaryBar) fed by useCustomSubjects / useCustomDraft / useMcqPools, and Start: pickCustom (prefer = ids
   not answered right, from progress: untouched or last answered wrong, as Subject Care's "left") -> startExam({ id:
   'custom', title: customTitle(names), questions, scope: null }, router) with the global time per question. */
export function McqCustom(_: ScreenProps) {
  const router = useRouter();
  const settings = useSettings();
  const results = useProgress(s => s.results);
  const subjects = useCustomSubjects('mcq');
  const [draft, update] = useCustomDraft('mcq');
  const phone = useLayout() === 'phone';

  /* a saved pick whose subject is gone (source changed, subject emptied) is dropped; kept as is while subjects load */
  const picks = useMemo<CustomPick[]>(() => {
    if (!subjects) return draft.picks;
    const known = new Set(subjects.map(s => s.topic));
    return draft.picks.filter(p => known.has(p.topic));
  }, [subjects, draft.picks]);

  const { pools, error } = useMcqPools(picks);
  const avail = useMemo(() => {
    const a: Record<string, number> = {};
    if (pools) picks.forEach(p => { a[p.topic] = pools[p.topic]?.length ?? 0; });
    return a;
  }, [pools, picks]);
  const total = Object.values(avail).reduce((s, n) => s + n, 0);
  const ready = !!pools && picks.length > 0;
  const max = ready && total > 0 ? clampCount(Math.min(total, CUSTOM_MAX.mcq), CUSTOM_MAX.mcq) : CUSTOM_MAX.mcq;
  const count = clampCount(draft.count, max);
  const per = perQSec(settings);
  const minutes = Math.max(1, Math.ceil((count * per) / 60));

  /* ids not answered right yet (untouched or last answered wrong in an exam) */
  const seen = useMemo(() => answeredByTopic(results), [results]);
  const prefer = useMemo(() => {
    if (!draft.prefer || !pools) return null;
    const s = new Set<string>();
    picks.forEach(p => {
      const got = seen.get(p.topic);
      (pools[p.topic] ?? []).forEach(q => { if (got?.get(q.id) !== true) s.add(q.id); });
    });
    return s;
  }, [draft.prefer, pools, picks, seen]);

  const names = useMemo(() => {
    const byTopic = new Map((subjects ?? []).map(s => [s.topic, s.name]));
    return picks.map(p => byTopic.get(p.topic) ?? p.topic);
  }, [subjects, picks]);

  const reason = !picks.length ? CX.pickFirst : !pools ? CX.loading : undefined;
  const disabled = !!reason || total === 0;

  const onStart = () => {
    if (!pools || !picks.length || !total) return;
    const questions = pickCustom(pools, count, draft.split, prefer);
    void startExam({ id: 'custom', title: customTitle(names), questions, scope: null, from: 'custom' }, router);
  };

  const bar = (
    <SummaryBar kind="mcq" count={ready ? count : 0} subjects={picks.length} minutes={ready ? minutes : 0}
      disabled={disabled} reason={reason} onStart={onStart} />
  );
  return (
    <View testID="v4-cx-mcq">
      <PageHeader title={CX.title.mcq} chip={<SourceChip kind="mcq" />} />
      <T v="body" tone="sub" className="mb-4">{CX.intro.mcq}</T>
      {!subjects ? (
        <><SkeletonCard /><SkeletonCard /></>
      ) : (
        <>
          <Section title={CX.step.subjects}>
            <SubjectPicker subjects={subjects} picks={picks} onChange={next => update({ picks: next })} />
          </Section>
          {error ? <ErrorState /> : null}
          <Section title={CX.step.count}>
            <CountPicker kind="mcq" value={count} max={max} onChange={n => update({ count: clampCount(n, max) })}
              split={draft.split} onSplit={split => update({ split })}
              prefer={draft.prefer} onPrefer={on => update({ prefer: on })} />
          </Section>
          {/* on phone the bar is sticky: it must be a direct child of the page, not inside a Section */}
          {phone ? bar : <Section title={CX.step.start}>{bar}</Section>}
        </>
      )}
    </View>
  );
}
