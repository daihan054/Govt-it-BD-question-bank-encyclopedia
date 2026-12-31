import type { ScreenMap } from '../shell/types';
import { FlashHome } from './FlashHome';
import { FlashReview } from './FlashReview';

/* Flashcards: the deck overview and a review session (src/features/flash/useDeck.ts, src/lib/flashcards.ts) */
export const screens: ScreenMap = {
  'flash.home': { Screen: FlashHome, title: 'Flashcards' },
  'flash.review': { Screen: FlashReview, title: 'Review', scroll: 'page' },
};
