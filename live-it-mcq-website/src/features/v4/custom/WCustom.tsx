import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { CUSTOM_MAX, customTitle, fitPicks, pickCustom, type CustomPick } from '@/lib/customExam';
import { wMarksPerQ, writtenMinutes } from '@/lib/settings';
import { getMode, wexamPath } from '@/lib/uiMode';
import { useSettings } from '@/state/store';
import { startWritten } from '@/features/written/start';
import { ErrorState, Section, SkeletonRows, SourceChip, T, useLayout } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { CountPicker } from './CountPicker';
import { CX } from './copy';
import { SubjectPicker } from './SubjectPicker';
import { SummaryBar } from './SummaryBar';
import type { CustomSubject } from './types';
import { useCustomDraft } from './useCustomDraft';
import { useWrittenPools } from './useCustomPools';
import { useCustomSubjects } from './useCustomSubjects';

/* how many questions the picks hold by index.json's counts (used until the subject files load) */
function estimate(picks: CustomPick[], byTopic: Map<string, CustomSubject>): number {
  return picks.reduce((sum, p) => {
    const s = byTopic.get(p.topic);
    if (!s) return sum;
    if (p.subs === null) return sum + s.n;
    const keep = new Set(p.subs);
    return sum + s.subs.filter(x => keep.has(x.key)).reduce((a, x) => a + x.n, 0);
  }, 0);
}

/* /v4/written/custom (testID v4-cx-written): the written Custom Exam. Step 1 picks subjects (and subtopics), step 2 the
   count and spread, step 3 starts a random written exam drawn from them. Time and marks come from the Written settings;
   the exam id is 'w-custom' (the same as the v3 custom written exam), so the result shows no subtopic retry card. */
export function WCustom(_: ScreenProps) {
  const router = useRouter();
  const settings = useSettings();
  const { subjects, error: listError, retry: retryList } = useCustomSubjects('written');
  const [draft, update] = useCustomDraft('written');
  const phone = useLayout() === 'phone';
  const [busy, setBusy] = useState(false);

  const byTopic = useMemo(() => new Map((subjects || []).map(s => [s.topic, s])), [subjects]);
  /* a saved pick whose subject or subtopics the source empties (or the bank renamed) is cut (fitPicks) */
  const picks = useMemo(() => (subjects ? fitPicks(draft.picks, subjects) : []), [subjects, draft.picks]);
  const { pools, error, retry } = useWrittenPools(picks);

  const total = useMemo(
    () => (pools ? Object.values(pools).reduce((a, list) => a + list.length, 0) : estimate(picks, byTopic)),
    [pools, picks, byTopic],
  );
  /* before a pick (or while nothing is available) the count is not capped by the choice, as on the MCQ page */
  const max = picks.length && total > 0 ? Math.min(total, CUSTOM_MAX.written) : CUSTOM_MAX.written;
  const count = Math.max(1, Math.min(draft.count, max));
  const minutes = writtenMinutes(count, settings);
  const names = picks.map(p => byTopic.get(p.topic)?.name || p.topic);

  const loading = picks.length > 0 && !pools && !error;
  const reason = !picks.length ? CX.pickFirst : error ? CX.loadError : loading ? CX.loading : pools && total === 0 ? CX.empty : undefined;
  const disabled = busy || !!reason || !pools || total === 0;

  const start = async () => {
    if (disabled || !pools) return;
    setBusy(true);
    try {
      const questions = pickCustom(pools, count, draft.split);
      await startWritten({
        id: 'w-custom', title: customTitle(names), minutes: writtenMinutes(questions.length, settings),
        marks: wMarksPerQ(settings), questions,
      }, router, false, wexamPath(getMode()));
    } finally {
      setBusy(false);
    }
  };

  const bar = (
    <SummaryBar kind="written" count={pools ? Math.min(count, total) : count} subjects={picks.length} minutes={minutes}
      disabled={disabled} reason={reason} onStart={start} />
  );
  return (
    <View testID="v4-cx-written">
      <PageHeader title={CX.title.written} chip={<SourceChip kind="written" />} />
      <T v="body" tone="sub" className="mb-4">{CX.intro.written}</T>
      <Section title={CX.step.subjects} testID="cx-step-subjects">
        {subjects === null ? (listError ? <ErrorState testID="cx-error" onRetry={retryList} /> : <SkeletonRows rows={8} />) : (
          <SubjectPicker subjects={subjects} picks={picks} onChange={next => update({ picks: next })} />
        )}
      </Section>
      <Section title={CX.step.count} testID="cx-step-count">
        <CountPicker kind="written" value={count} max={max} onChange={n => update({ count: n })}
          split={draft.split} onSplit={split => update({ split })} />
      </Section>
      {error ? <ErrorState testID="cx-error" onRetry={retry} /> : null}
      {/* on phone the bar is sticky: it must be a direct child of the page, not inside a Section */}
      {phone ? bar : <Section title={CX.step.start} testID="cx-step-start">{bar}</Section>}
    </View>
  );
}
