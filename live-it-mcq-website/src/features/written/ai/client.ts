import type { AiConfig, AiRequest, AiReview, AiUsage } from '../../../lib/aiTypes';
import type { Account } from '../../../state/sync/types';

/** Signed in for AI purposes: the test fake's signedIn when the fake is active, else the account */
export function aiSignedIn(account: Account): boolean {
  throw new Error('not implemented');
}

/** Firestore public/aiConfig, with defaults; enabled is false when the site has no App Check key yet */
export function getAiConfig(): Promise<AiConfig> {
  throw new Error('not implemented');
}

/** Today's (Dhaka day) successful gradings for the signed-in user */
export function getUsage(): Promise<AiUsage> {
  throw new Error('not implemented');
}

/**
 * Check the config and the daily limit, call the model through Firebase AI Logic (App Check, signed-in user,
 * server template), parse the reply with parseAiReply, and count the grading only when it succeeded.
 * Throws AiError with a code the UI turns into a Bengali message.
 */
export function runAiGrade(req: AiRequest, signal?: AbortSignal): Promise<AiReview> {
  throw new Error('not implemented');
}
