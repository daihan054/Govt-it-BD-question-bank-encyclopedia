import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';

export type ModalProps = {
  visible: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  variant?: 'dialog' | 'image';
  testID?: string;
};

const loadOverlays = () => import('./overlays');
const ModalSheet = lazy(() => loadOverlays().then(m => ({ default: m.ModalSheet })));
export const SettingsPanel = lazy(() => loadOverlays().then(m => ({ default: m.SettingsPanel })));
export const ConfirmSheet = lazy(() => loadOverlays().then(m => ({ default: m.ConfirmSheet })));
export const preloadOverlays = () => loadOverlays();

export function useEverShown(visible: boolean) {
  const [ever, setEver] = useState(visible);
  useEffect(() => { if (visible) setEver(true); }, [visible]);
  return ever || visible;
}

export function Modal(props: ModalProps) {
  if (!useEverShown(props.visible)) return null;
  return <Suspense fallback={null}><ModalSheet {...props} /></Suspense>;
}
