import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from '@/components/cn';
import type { CustomPick } from '@/lib/customExam';
import { Btn, Icon, IconBtn, SearchField, T, useDesktop } from '../kit';
import { CX } from './copy';
import type { CustomSubject } from './types';

/* OWNER: agent "subject-picker". Step 1: a search field (testID cx-search), Select all (cx-all) / Clear (cx-clear), and the
   subjects grouped Technical then General; each row is a checkbox (role="checkbox", aria-checked true / false / "mixed",
   testID cx-subj-<topic>) with name and question count, and a chevron button (cx-expand-<topic>) that shows its subtopics
   as checkboxes (cx-sub-<topic>-<i>); unticking every subtopic unticks the subject. Rows 44 px high. */

type Check = boolean | 'mixed';

/* the tick state of a subject under its pick (a sub list that covers every subtopic counts as the whole subject) */
function stateOf(s: CustomSubject, p: CustomPick | undefined): Check {
  if (!p) return false;
  if (p.subs === null) return true;
  const keys = new Set(p.subs);
  if (s.subs.length > 0 && s.subs.every(x => keys.has(x.key))) return true;
  return s.subs.some(x => keys.has(x.key)) ? 'mixed' : false;
}

/* the questions a pick gives */
function countOf(s: CustomSubject, p: CustomPick | undefined): number {
  if (!p) return 0;
  if (p.subs === null) return s.n;
  const keys = new Set(p.subs);
  return s.subs.reduce((a, x) => a + (keys.has(x.key) ? x.n : 0), 0);
}

/* replace (or add / drop) one subject's pick, keeping the others in their order */
function withPick(picks: CustomPick[], topic: string, next: CustomPick | null): CustomPick[] {
  const i = picks.findIndex(p => p.topic === topic);
  if (i < 0) return next ? [...picks, next] : picks;
  return next ? picks.map((p, j) => (j === i ? next : p)) : picks.filter((_, j) => j !== i);
}

/* a 22 px tick box: filled with a check when on, a dash when part of it is chosen */
function Box({ on }: { on: Check }) {
  return (
    <View className={cn('h-[22px] w-[22px] items-center justify-center rounded-md border-2',
      on ? 'border-blue bg-blue' : 'border-sub bg-card')}>
      {on === true ? <Icon name="check" size={16} tone="onfill" strokeWidth={3} />
        : on === 'mixed' ? <Icon name="minus" size={16} tone="onfill" strokeWidth={3} /> : null}
    </View>
  );
}

function CheckRow({ on, label, title, n, onPress, testID, sub }: {
  on: Check; label: string; title: string; n: number; onPress: () => void; testID: string; sub?: boolean;
}) {
  return (
    <Pressable onPress={onPress} role="checkbox" aria-checked={on} accessibilityLabel={label} testID={testID}
      className={cn('min-h-[44px] flex-1 flex-row items-center gap-3 rounded-lg py-1.5 pr-2 hover:bg-soft active:bg-soft web:cursor-pointer',
        sub ? 'pl-3' : 'pl-2')}>
      <Box on={on} />
      <T v={sub ? 'label' : 'body'} b={!sub && on !== false} className="min-w-0 flex-1" numberOfLines={2}>{title}</T>
      <T v="caption" tone="sub" numberOfLines={1}>{CX.available(n)}</T>
    </Pressable>
  );
}

function SubjectItem({ s, pick, open, onToggleOpen, onPick }: {
  s: CustomSubject; pick: CustomPick | undefined; open: boolean; onToggleOpen: () => void; onPick: (next: CustomPick | null) => void;
}) {
  const on = stateOf(s, pick);
  const keys = new Set(pick ? (pick.subs ?? s.subs.map(x => x.key)) : []);
  const toggleSub = (key: string) => {
    const next = keys.has(key) ? [...keys].filter(k => k !== key) : [...keys, key];
    if (next.length === 0) onPick(null);
    else if (s.subs.every(x => next.includes(x.key))) onPick({ topic: s.topic, subs: null });
    else onPick({ topic: s.topic, subs: s.subs.map(x => x.key).filter(k => next.includes(k)) });
  };
  return (
    <View className="gap-0.5">
      <View className="flex-row items-center gap-1">
        <CheckRow on={on} label={`${s.name}, ${CX.available(s.n)}`} title={s.name} n={s.n} testID={`cx-subj-${s.topic}`}
          onPress={() => onPick(on === true ? null : { topic: s.topic, subs: null })} />
        {s.subs.length > 0 ? (
          <IconBtn icon={open ? 'down' : 'chevron'} tone="sub" label={open ? CX.collapse(s.name) : CX.expand(s.name)}
            onPress={onToggleOpen} testID={`cx-expand-${s.topic}`} {...({ 'aria-expanded': open } as object)} />
        ) : null}
      </View>
      {open && s.subs.length > 0 ? (
        <View className="ml-5 gap-0.5 border-l-2 border-line pl-2" testID={`cx-subs-${s.topic}`}>
          {s.subs.map((x, i) => (
            <CheckRow key={x.key} sub on={keys.has(x.key)} label={`${x.label}, ${CX.available(x.n)}`} title={x.label} n={x.n}
              testID={`cx-sub-${s.topic}-${i}`} onPress={() => toggleSub(x.key)} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

export function SubjectPicker({ subjects, picks, onChange }: { subjects: CustomSubject[]; picks: CustomPick[]; onChange: (picks: CustomPick[]) => void }) {
  const desk = useDesktop();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const byTopic = useMemo(() => new Map(picks.map(p => [p.topic, p])), [picks]);

  const needle = q.trim().toLowerCase();
  const visible = needle ? subjects.filter(s => s.name.toLowerCase().includes(needle)) : subjects;
  const groups = [
    { key: 'technical', title: CX.technical, list: visible.filter(s => !s.general) },
    { key: 'general', title: CX.general, list: visible.filter(s => s.general) },
  ].filter(g => g.list.length > 0);

  let nSubj = 0;
  let nQ = 0;
  for (const s of subjects) {
    const p = byTopic.get(s.topic);
    const c = countOf(s, p);
    if (p && c > 0) { nSubj += 1; nQ += c; }
  }

  const selectAll = () => {
    let next = picks;
    for (const s of visible) next = withPick(next, s.topic, { topic: s.topic, subs: null });
    onChange(next);
  };
  const toggleOpen = (topic: string) => setOpen(prev => {
    const n = new Set(prev);
    if (n.has(topic)) n.delete(topic); else n.add(topic);
    return n;
  });
  const allOn = visible.length > 0 && visible.every(s => stateOf(s, byTopic.get(s.topic)) === true);

  return (
    <View className="gap-3" testID="cx-subjects">
      <View className="flex-row items-center gap-2" aria-live="polite">
        <Icon name={nSubj ? 'check' : 'info'} size={18} tone={nSubj ? 'ok' : 'sub'} />
        <T v="label" b={nSubj > 0} tone={nSubj ? 'ink' : 'sub'} testID="cx-chosen">{nSubj ? CX.chosen(nSubj, nQ) : CX.none}</T>
      </View>
      <View className={cn('gap-3', desk && 'flex-row flex-wrap items-center')}>
        <SearchField value={q} onChangeText={setQ} label={CX.search} testID="cx-search" className={desk ? 'w-[360px] max-w-full' : undefined} />
        <View className="flex-row flex-wrap gap-2">
          <Btn icon="check" variant="secondary" onPress={selectAll} disabled={allOn || visible.length === 0} testID="cx-all">{CX.all}</Btn>
          <Btn icon="close" variant="ghost" onPress={() => onChange([])} disabled={picks.length === 0} testID="cx-clear">{CX.clear}</Btn>
        </View>
      </View>
      {subjects.length === 0 ? (
        <T v="body" tone="sub" className="py-4 text-center" testID="cx-nosubjects">{CX.noSubjects}</T>
      ) : groups.length === 0 ? (
        <T v="body" tone="sub" className="py-4 text-center" testID="cx-nomatch">{CX.noMatch}</T>
      ) : groups.map(g => (
        <View key={g.key} className="gap-1" role="group" aria-label={g.title} testID={`cx-group-${g.key}`}>
          <T v="caption" b tone="sub" className="px-2 uppercase tracking-wide" role="heading" aria-level={3}>{g.title}</T>
          <View className={cn('rounded-xl border border-line bg-card p-1', desk && 'flex-row flex-wrap')}>
            {g.list.map(s => (
              <View key={s.topic} className={desk ? 'w-1/2 p-0.5' : 'p-0.5'}>
                <SubjectItem s={s} pick={byTopic.get(s.topic)} open={open.has(s.topic)} onToggleOpen={() => toggleOpen(s.topic)}
                  onPick={next => onChange(withPick(picks, s.topic, next))} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
