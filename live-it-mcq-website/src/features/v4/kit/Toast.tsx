import { useEffect } from 'react';
import { View } from 'react-native';
import { create } from 'zustand';
import { cn } from '@/components/cn';
import { Icon } from './Icon';
import { T } from './T';

/* quiet feedback after an action ("Marked as memorized", "Deleted", "Settings saved"); one at a time, read out politely */
type ToastTone = 'info' | 'ok' | 'no';
interface ToastState { id: number; text: string; tone: ToastTone }
const useToastStore = create<ToastState>(() => ({ id: 0, text: '', tone: 'info' }));

export function toast(text: string, tone: ToastTone = 'info'): void {
  useToastStore.setState(s => ({ id: s.id + 1, text, tone }));
}

export function ToastHost({ bottom = 16 }: { bottom?: number }) {
  const { id, text, tone } = useToastStore();
  useEffect(() => {
    if (!text) return;
    const t = setTimeout(() => useToastStore.setState({ text: '' }), 2600);
    return () => clearTimeout(t);
  }, [id, text]);
  return (
    <View pointerEvents="none" aria-live="polite" testID="v4-toast-live"
      style={{ position: 'fixed' as never, left: 0, right: 0, bottom, zIndex: 50, alignItems: 'center', paddingHorizontal: 16 }}>
      {text ? (
        <View key={id} testID="v4-toast" className={cn('lm-reveal max-w-[480px] flex-row items-center gap-2 rounded-lg px-4 py-3',
          'bg-ink shadow-[0_8px_30px_rgba(20,30,60,0.16)]')}>
          <Icon name={tone === 'no' ? 'alert' : 'check'} size={18} tone={tone === 'no' ? 'no' : 'ok'} />
          <T v="label" tone="inverse">{text}</T>
        </View>
      ) : null}
    </View>
  );
}
