import type { CustomKind } from '@/lib/customExam';

/* one subject as the picker lists it (from index.json; n counts the questions of the current source) */
export interface CustomSubject {
  topic: string;
  /* display name (tn(topic) for MCQ, the written topic's name) */
  name: string;
  n: number;
  general: boolean;
  /* key: MCQ sub name / written sub key (as CustomPick.subs uses); label: shown name */
  subs: { key: string; label: string; n: number }[];
}

export interface CustomPageProps {
  kind: CustomKind;
}
