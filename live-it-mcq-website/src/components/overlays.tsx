import { useEffect, useState, type ReactNode } from 'react';
import { Modal as RNModal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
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

export function CloseX({ onPress, size = 'text-[1.5rem]', className, label = 'বন্ধ', glyph = '×' }: {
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
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="বন্ধ" testID={`${testID}-bg`} />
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
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="বন্ধ করুন" testID="drawer-backdrop" />
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', top: 0, right: 0, bottom: 0, width, boxShadow: '-6px 0 24px rgba(0,0,0,0.18)' }, panel]}>
        <View className="flex-1 border-l border-line bg-card" testID="drawer" role="dialog" aria-modal>
          <ScrollView contentContainerClassName="p-4">
            <View className="mb-2.5 flex-row items-center justify-between">
              <Heading level={2}>{title}</Heading>
              <CloseX onPress={onClose} size="text-[1.3rem]" glyph="✕" label="বন্ধ করুন" className="rounded-lg px-2 py-1" />
            </View>
            {children}
          </ScrollView>
        </View>
      </Animated.View>
    </RNModal>
  );
}
