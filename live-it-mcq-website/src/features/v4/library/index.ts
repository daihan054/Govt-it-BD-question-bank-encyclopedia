import type { ScreenMap } from '../shell/types';
import { HandnoteDoc, HandnotePart, SuggestionDoc, VivaDoc } from './Docs';
import { Handnotes, LibraryHome, Suggestions, Viva } from './Lists';

/* Library: study material hub, hand notes, suggestions, viva (agent LIB) */
export const screens: ScreenMap = {
  'library.home': { Screen: LibraryHome },
  'library.handnotes': { Screen: Handnotes },
  'library.hnGroup': { Screen: Handnotes },
  'library.handnote': { Screen: HandnoteDoc },
  'library.handnotePart': { Screen: HandnotePart },
  'library.suggestions': { Screen: Suggestions },
  'library.suggestion': { Screen: SuggestionDoc },
  'library.viva': { Screen: Viva },
  'library.vivaDoc': { Screen: VivaDoc },
};
