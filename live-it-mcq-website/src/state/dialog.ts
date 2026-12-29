import { createStore } from 'zustand/vanilla';

/* In-app confirm and alert, in place of the browser's window.confirm / window.alert. ask() and tell() queue a dialog
   and resolve when the user answers; DialogHost (src/components/DialogHost.tsx) shows the first one. Before a host is
   mounted (very early boot, Node tests) they fall back to the browser's dialogs, or answer yes. Pure: no React Native. */

export interface DialogSpec {
  title?: string;
  message: string;
  ok?: string;
  cancel?: string | null; /* null: an alert, one button */
  danger?: boolean; /* a destructive OK: red, and Cancel gets the first focus */
}

export interface OpenDialog extends Required<Pick<DialogSpec, 'message'>> {
  id: number;
  title?: string;
  ok: string;
  cancel: string | null;
  danger: boolean;
  resolve: (yes: boolean) => void;
}

export interface DialogState {
  queue: OpenDialog[];
  hosts: number;
}

export const dialogStore = createStore<DialogState>(() => ({ queue: [], hosts: 0 }));

let nextId = 1;

type NativeDialogs = { confirm?: (m: string) => boolean; alert?: (m: string) => void };
const native = (): NativeDialogs => globalThis as unknown as NativeDialogs;

function open(spec: DialogSpec, alertOnly: boolean): Promise<boolean> {
  const message = spec.message;
  if (!dialogStore.getState().hosts) {
    const n = native();
    if (alertOnly) {
      if (typeof n.alert === 'function') n.alert(message);
      return Promise.resolve(true);
    }
    return Promise.resolve(typeof n.confirm === 'function' ? n.confirm(message) : true);
  }
  return new Promise<boolean>(resolve => {
    const d: OpenDialog = {
      id: nextId++, title: spec.title, message,
      ok: spec.ok || 'OK', cancel: alertOnly ? null : spec.cancel === undefined ? 'Cancel' : spec.cancel,
      danger: !!spec.danger, resolve,
    };
    dialogStore.setState(s => ({ queue: [...s.queue, d] }));
  });
}

const asSpec = (x: DialogSpec | string): DialogSpec => (typeof x === 'string' ? { message: x } : x);

/* a yes/no question: true when the user chose OK */
export const ask = (spec: DialogSpec | string): Promise<boolean> => open(asSpec(spec), false);

/* a message with one OK button */
export const tell = (spec: Omit<DialogSpec, 'cancel'> | string): Promise<void> => open(asSpec(spec), true).then(() => undefined);

/* the host answers the dialog on top */
export function answer(id: number, yes: boolean): void {
  const d = dialogStore.getState().queue.find(x => x.id === id);
  if (!d) return;
  dialogStore.setState(s => ({ queue: s.queue.filter(x => x.id !== id) }));
  d.resolve(d.cancel === null ? true : yes);
}

export function registerHost(): () => void {
  dialogStore.setState(s => ({ hosts: s.hosts + 1 }));
  return () => dialogStore.setState(s => ({ hosts: Math.max(0, s.hosts - 1) }));
}
