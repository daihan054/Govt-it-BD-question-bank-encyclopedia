import { W_SIZES } from '../../../lib/wcover';
import { gradeFromInput, gradeMarks } from '../../../lib/written';
import type { Grade } from '../../../state/types';

/* Pure helpers of the v4 written exam's marking cards and next-exam card (relative imports, so node tests can load it) */

/* the student's own marks as typed: Bengali digits and a decimal comma (a Bengali keyboard's) read as the number meant */
export const ownMarks = (typed: string, marks: number): { got: number; grade: Grade } =>
  gradeFromInput(typed.trim().replace(/[\u09e6-\u09ef]/g, d => String(d.charCodeAt(0) - 0x09e6)).replace(',', '.'), marks);

const AT: Record<Grade, number> = { no: 0, part: 1, ok: 2 };

/* what a card shows for marks the student gave: the preset button only when the marks are that button's (Partial = half),
   else the number in the Own field, so a reload never shows "Partial (5)" for 7 marks */
export function selfShown(self: boolean, got: number | undefined, grade: Grade | undefined, marks: number): { picked: Grade | ''; own: string } {
  if (!self || got === undefined || !grade) return { picked: '', own: '' };
  return gradeMarks(marks)[AT[grade]] === got ? { picked: grade, own: '' } : { picked: '', own: String(got) };
}

/* the next-exam size picker: the usual sizes and this exam's own size (the default), each cut to the questions left */
export const nextSize = (size: number, left: number): number => Math.max(1, Math.min(size, left));
export const nextSizes = (size: number, left: number): number[] =>
  [...new Set([...W_SIZES, size].map(n => nextSize(n, left)))].sort((a, b) => a - b);
