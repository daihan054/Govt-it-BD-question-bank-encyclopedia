import type { ScreenMap } from '../shell/types';
import { HandnoteDoc, HandnotePart, SuggestionDoc, VivaDoc } from './Docs';
import { Handnotes, LibraryHome, Suggestions, Viva } from './Lists';

/* Library: study material hub, hand notes, suggestions, viva (agent LIB). 'doc': pages of one long running text; a hand
   note's own page lists its subtopics, so it keeps the list width */
export const screens: ScreenMap = {
  'library.home': { Screen: LibraryHome },
  'library.handnotes': { Screen: Handnotes },
  'library.hnGroup': { Screen: Handnotes },
  'library.handnote': { Screen: HandnoteDoc },
  'library.handnotePart': { Screen: HandnotePart, width: 'doc' },
  'library.suggestions': { Screen: Suggestions },
  'library.suggestion': { Screen: SuggestionDoc, width: 'doc' },
  'library.viva': { Screen: Viva },
  'library.vivaDoc': { Screen: VivaDoc, width: 'doc' },
};
