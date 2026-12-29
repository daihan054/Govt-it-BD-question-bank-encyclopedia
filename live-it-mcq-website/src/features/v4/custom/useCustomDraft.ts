import { useCallback, useRef, useState } from 'react';
import { Platform } from 'react-native';
import type { CustomDraft, CustomKind } from '@/lib/customExam';
import { CUSTOM_DEFAULT, cleanDraft } from '@/lib/customExam';

/* OWNER: agent "draft". The form state of one kind, kept in localStorage under 'livemcq-custom-<kind>' (this device only,
   never synced; read back through cleanDraft). Returns [draft, update(patch)].
   UI state only: it never goes to the progress store or the cloud. */

const DRAFT_PREFIX = 'livemcq-custom-';
/* a well-formed draft is far smaller; anything bigger is not written */
const MAX_DRAFT_CHARS = 20 * 1024;

const draftKey = (kind: CustomKind): string => DRAFT_PREFIX + kind;

function readDraft(kind: CustomKind): CustomDraft {
  try {
    if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return CUSTOM_DEFAULT[kind];
    const text = localStorage.getItem(draftKey(kind));
    if (!text || text.length > MAX_DRAFT_CHARS) return CUSTOM_DEFAULT[kind];
    return cleanDraft(kind, JSON.parse(text));
  } catch (e) {
    return CUSTOM_DEFAULT[kind];
  }
}

function writeDraft(kind: CustomKind, draft: CustomDraft): void {
  try {
    if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return;
    const text = JSON.stringify(draft);
    if (text.length > MAX_DRAFT_CHARS) return;
    localStorage.setItem(draftKey(kind), text);
  } catch (e) {
    /* private mode or quota: the draft just is not kept */
  }
}

export function useCustomDraft(kind: CustomKind): [CustomDraft, (patch: Partial<CustomDraft>) => void] {
  const [state, setState] = useState<{ kind: CustomKind; draft: CustomDraft }>(() => ({ kind, draft: readDraft(kind) }));
  /* the page may switch kind without remounting: read that kind's draft once */
  let current = state;
  if (state.kind !== kind) {
    current = { kind, draft: readDraft(kind) };
    setState(current);
  }
  const ref = useRef(current);
  ref.current = current;

  const update = useCallback((patch: Partial<CustomDraft>) => {
    const { kind: k, draft } = ref.current;
    const next: CustomDraft = { ...draft, ...patch };
    ref.current = { kind: k, draft: next };
    setState(ref.current);
    writeDraft(k, next);
  }, []);

  return [current.draft, update];
}
