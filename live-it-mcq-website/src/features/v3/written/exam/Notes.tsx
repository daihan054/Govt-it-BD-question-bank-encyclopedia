import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';
import { progressStore, useProgress } from '@/state/store';
import { signIn } from '@/state/useSync';
import type { AiMod } from './aiModule';

export type Gate = 'loading' | 'ready' | 'off' | 'failed' | 'signedout' | 'local' | 'noweb';

export const PRIVACY = 'Your photos stay on this device. They are sent only to Google\'s AI, for marking, and are deleted once the result is saved.';

export function Privacy({ memOnly }: { memOnly: boolean }) {
  return (
    <View className="gap-1" testID="v3x-privacy">
      <Muted className="block">{`🔒 ${PRIVACY}`}</Muted>
      {memOnly && (
        <Txt tone="text-warn" testID="v3x-memonly">
          This browser cannot keep photos on the device — they are lost if you reload or close this page.
        </Txt>
      )}
    </View>
  );
}

/* the AI notice, the same text and setting (aiConsent) as the AI panel's */
export function Consent({ ai }: { ai: AiMod | null }) {
  const consent = useProgress(s => !!s.settings.aiConsent);
  if (consent || !ai) return null;
  return (
    <View className="mt-2 gap-1.5 rounded-lg border border-warn bg-card p-2.5" testID="v3x-consent-box">
      <Txt>{ai.CONSENT}</Txt>
      <Row>
        <Button variant="primary" size="sm" onPress={() => progressStore.getState().saveSettings({ aiConsent: true })} testID="v3x-consent">
          Got it, I agree
        </Button>
      </Row>
    </View>
  );
}

const GATE_TEXT: Partial<Record<Gate, string>> = {
  off: 'AI check is turned off right now — mark your answers yourself.',
  failed: 'Could not load AI check settings — check your internet and open this page again, or mark your answers yourself.',
  local: 'AI marking is not available in local mode — mark your answers yourself.',
  noweb: 'AI marking works on the website only — mark your answers yourself.',
};

/* why AI cannot mark right now; nothing when it can */
export function GateNote({ gate, msg }: { gate: Gate; msg?: string }) {
  if (gate === 'ready' || gate === 'loading') return null;
  if (gate === 'signedout') {
    return (
      <View className="mt-2 gap-2 rounded-lg border border-line bg-card p-2.5" testID="v3x-gate">
        <Txt>Sign in with Google to get AI marking, or mark your answers yourself. Your photos are kept.</Txt>
        <Row><Button variant="primary" size="sm" onPress={() => signIn()} testID="v3x-signin">Sign in with Google</Button></Row>
      </View>
    );
  }
  return <Txt tone="text-warn" className="mt-2 block" testID="v3x-gate">{(gate === 'off' && msg) || GATE_TEXT[gate] || ''}</Txt>;
}
