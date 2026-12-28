import { createContext, Suspense, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { SettingsPanel, useEverShown } from './Modal';

type DrawerApi = { isOpen: boolean; open: () => void; close: () => void; toggle: () => void };
const DrawerContext = createContext<DrawerApi>({ isOpen: false, open: () => {}, close: () => {}, toggle: () => {} });

export function SettingsDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen(v => !v), []);
  const api = useMemo(() => ({ isOpen, open, close, toggle }), [isOpen, open, close, toggle]);
  return <DrawerContext.Provider value={api}>{children}</DrawerContext.Provider>;
}

export const useSettingsDrawer = () => useContext(DrawerContext);

export function SettingsDrawer({ children, title = 'Settings', visible, onClose }: {
  children?: ReactNode; title?: ReactNode; visible?: boolean; onClose?: () => void;
}) {
  const ctx = useSettingsDrawer();
  const shown = visible ?? ctx.isOpen;
  if (!useEverShown(shown)) return null;
  return (
    <Suspense fallback={null}>
      <SettingsPanel visible={shown} onClose={onClose ?? ctx.close} title={title}>{children}</SettingsPanel>
    </Suspense>
  );
}
