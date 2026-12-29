import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Modal as RNModal, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { cn } from './cn';
import type { ModalProps } from './Modal';
import { Heading, Txt } from './Txt';

export const SHEET_BREAKPOINT = 600;

export function usePresence(visible: boolean, openMs: number, closeMs: number) {
  const [mounted, setMounted] = useState(visible);
  const progress = useSharedValue(0);
  useEffect(() => {
    if (visible) {
      setMounted(true);
      progress.value = withTiming(1, { duration: openMs, easing: Easing.out(Easing.cubic) });
      return;
    }
    progress.value = withTiming(0, { duration: closeMs, easing: Easing.in(Easing.cubic) });
    const t = setTimeout(() => setMounted(false), closeMs);
    return () => clearTimeout(t);
  }, [visible, openMs, closeMs, progress]);
  return { mounted, progress };
}

export function CloseX({ onPress, size = 'text-[1.5rem]', className, label = 'Close', glyph = '×' }: {
  onPress: () => void; size?: string; className?: string; label?: string; glyph?: string;
}) {
  return (
    <Pressable onPress={onPress} accessibilityLabel={label} role="button" testID="modal-x" className={cn('web:cursor-pointer', className)}>
      <Txt size={size} tone="text-mut" className="leading-none">{glyph}</Txt>
    </Pressable>
  );
}

export function ModalSheet({ visible, onClose, title, children, variant = 'dialog', testID = 'modal' }: ModalProps) {
  const { width, height } = useWindowDimensions();
  const { mounted, progress } = usePresence(visible, 240, 180);
  const image = variant === 'image';
  const sheet = !image && width < SHEET_BREAKPOINT;
  const maxHeight = height * 0.86;

  const backdrop = useAnimatedStyle(() => ({ opacity: progress.value }));
  const panel = useAnimatedStyle(() => sheet
    ? { transform: [{ translateY: interpolate(progress.value, [0, 1], [maxHeight, 0]) }] }
    : { opacity: progress.value, transform: [{ scale: interpolate(progress.value, [0, 1], [0.96, 1]) }] });

  if (!mounted) return null;
  return (
    <RNModal transparent visible animationType="none" onRequestClose={onClose}>
      <View style={StyleSheet.absoluteFill} className={sheet ? 'justify-end' : 'items-center justify-center p-[18px]'}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,14,24,0.55)' }, backdrop]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close" testID={`${testID}-bg`} />
        </Animated.View>
        <Animated.View style={[{ width: image ? undefined : '100%', maxWidth: image ? width * 0.94 : sheet ? undefined : 720, maxHeight }, panel]}>
          <View testID={testID} role="dialog" aria-modal style={{ maxHeight }}
            className={cn('relative overflow-hidden', !image && 'border border-line bg-card',
              sheet ? 'rounded-t-[14px] border-b-0' : 'rounded-[14px]')}>
            {sheet && <View className="items-center pt-2"><View className="h-1 w-10 rounded-full bg-line" /></View>}
            <ScrollView contentContainerClassName={cn('p-5', image && 'items-center')} style={{ maxHeight }}>
              {title !== undefined && <Heading level={2} className="mb-2.5 mr-1.5">{title}</Heading>}
              {children}
            </ScrollView>
            <CloseX onPress={onClose} className="absolute right-2.5 top-2" />
          </View>
        </Animated.View>
      </View>
    </RNModal>
  );
}

export function SettingsPanel({ visible, onClose, title, children }: {
  visible: boolean; onClose: () => void; title: ReactNode; children?: ReactNode;
}) {
  const { width: winW } = useWindowDimensions();
  const width = Math.min(380, winW * 0.92);
  const { mounted, progress } = usePresence(visible, 250, 220);
  const backdrop = useAnimatedStyle(() => ({ opacity: progress.value }));
  const panel = useAnimatedStyle(() => ({ transform: [{ translateX: interpolate(progress.value, [0, 1], [width + 30, 0]) }] }));

  if (!mounted) return null;
  return (
    <RNModal transparent visible animationType="none" onRequestClose={onClose}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,14,24,0.5)' }, backdrop]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close" testID="drawer-backdrop" />
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', top: 0, right: 0, bottom: 0, width, boxShadow: '-6px 0 24px rgba(0,0,0,0.18)' }, panel]}>
        <View className="flex-1 border-l border-line bg-card" testID="drawer" role="dialog" aria-modal>
          <ScrollView contentContainerClassName="p-4">
            <View className="mb-2.5 flex-row items-center justify-between">
              <Heading level={2}>{title}</Heading>
              <CloseX onPress={onClose} size="text-[1.3rem]" glyph="✕" label="Close" className="rounded-lg px-2 py-1" />
            </View>
            {children}
          </ScrollView>
        </View>
      </Animated.View>
    </RNModal>
  );
}

/* the in-app confirm / alert (src/state/dialog.ts): an alertdialog with its own title and message, Esc = cancel,
   Enter = the focused button (OK at first, Cancel at first when the action is destructive), focus goes back where it was;
   a centred card on wide screens, a bottom sheet with full-width 44 px buttons on phones */
export function ConfirmSheet({ dialog, onAnswer }: {
  dialog: { id: number; title?: string; message: string; ok: string; cancel: string | null; danger: boolean } | null;
  onAnswer: (id: number, yes: boolean) => void;
}) {
  const { width } = useWindowDimensions();
  const visible = !!dialog;
  const { mounted, progress } = usePresence(visible, 180, 140);
  const [shown, setShown] = useState(dialog);
  if (dialog && dialog !== shown) setShown(dialog);
  const d = dialog ?? shown;
  const sheet = width < SHEET_BREAKPOINT;
  const okRef = useRef<HTMLElement | null>(null);
  const cancelRef = useRef<HTMLElement | null>(null);
  const backTo = useRef<Element | null>(null);

  useEffect(() => {
    if (!dialog || Platform.OS !== 'web') return;
    backTo.current = document.activeElement;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onAnswer(dialog.id, false);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onAnswer(dialog.id, document.activeElement === okRef.current);
      } else if (e.key === 'Tab') {
        const items = [cancelRef.current, okRef.current].filter((x): x is HTMLElement => !!x);
        if (!items.length) return;
        const i = items.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length].focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      const el = backTo.current as HTMLElement | null;
      if (el && typeof el.focus === 'function') setTimeout(() => el.focus(), 0);
    };
  }, [dialog, onAnswer]);

  useEffect(() => {
    if (!dialog || !mounted || Platform.OS !== 'web') return;
    const t = setTimeout(() => (dialog.danger && dialog.cancel !== null ? cancelRef.current : okRef.current)?.focus?.(), 30);
    return () => clearTimeout(t);
  }, [dialog, mounted]);

  const backdrop = useAnimatedStyle(() => ({ opacity: progress.value }));
  const panel = useAnimatedStyle(() => sheet
    ? { transform: [{ translateY: interpolate(progress.value, [0, 1], [240, 0]) }] }
    : { opacity: progress.value, transform: [{ scale: interpolate(progress.value, [0, 1], [0.96, 1]) }] });

  if (!mounted || !d) return null;
  const btn = sheet ? 'min-h-[44px] w-full items-center justify-center' : 'min-h-[40px] items-center justify-center px-4';
  const title = `dlg-title-${d.id}`, msg = `dlg-msg-${d.id}`;
  return (
    <RNModal transparent visible animationType="none" onRequestClose={() => onAnswer(d.id, false)}>
      <View style={StyleSheet.absoluteFill} className={sheet ? 'justify-end' : 'items-center justify-center p-[18px]'}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,14,24,0.55)' }, backdrop]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => onAnswer(d.id, false)} accessibilityLabel={d.cancel ?? d.ok} testID="dlg-bg" />
        </Animated.View>
        <Animated.View style={[{ width: '100%', maxWidth: sheet ? undefined : 420 }, panel]}>
          <View testID="dlg" role="alertdialog" aria-modal aria-labelledby={d.title ? title : msg} aria-describedby={d.title ? msg : undefined}
            className={cn('border border-line bg-card p-5', sheet ? 'rounded-t-[14px] border-b-0 pb-7' : 'rounded-[14px]')}
            style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}>
            {d.title ? <Heading level={2} nativeID={title} testID="dlg-title" className="mb-1.5">{d.title}</Heading> : null}
            <Txt nativeID={msg} testID="dlg-msg" className="whitespace-pre-wrap leading-[1.6rem]">{d.message}</Txt>
            <View className={cn('mt-5 gap-2.5', sheet ? 'flex-col-reverse' : 'flex-row justify-end')}>
              {d.cancel !== null && (
                <Pressable ref={cancelRef as never} role="button" testID="dlg-cancel" onPress={() => onAnswer(d.id, false)}
                  className={cn('rounded-lg border border-line bg-card web:cursor-pointer focus-visible:outline-blue', btn)}>
                  <Txt>{d.cancel}</Txt>
                </Pressable>
              )}
              <Pressable ref={okRef as never} role="button" testID="dlg-ok" onPress={() => onAnswer(d.id, true)}
                className={cn('rounded-lg border web:cursor-pointer', d.danger ? 'border-no bg-no' : 'border-blue bg-blue', btn)}>
                <Txt b tone="text-white">{d.ok}</Txt>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </View>
    </RNModal>
  );
}
