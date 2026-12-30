import { useQueryClient } from '@tanstack/react-query';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { Markdown } from '@/components/Markdown';
import { Modal } from '@/components/Modal';
import { Muted } from '@/components/Txt';
import { loadExplanations } from '@/data/loaders';
import { dataKeys, useImageSizes } from '@/data/queries';
import { sizesFor } from './imageSizes';

type Ctx = { open: (id: string, topic: string) => void; busy: string | null };
const ExplainContext = createContext<Ctx>({ open: () => {}, busy: null });
export const useExplain = () => useContext(ExplainContext);

/* app.js's .expl-btn handler: loads the topic's explanations file once, then shows the text in the modal */
export function ExplainProvider({ children }: { children: ReactNode }) {
  const client = useQueryClient();
  const sizes = useImageSizes().data;
  const [busy, setBusy] = useState<string | null>(null);
  const [shown, setShown] = useState<{ text: string | undefined; failed?: boolean } | null>(null);
  const [visible, setVisible] = useState(false);

  const open = useCallback((id: string, topic: string) => {
    const show = (text: string | undefined, failed = false) => {
      setShown({ text, failed });
      setVisible(true);
    };
    if (!topic) return show(undefined);
    setBusy(id);
    client.fetchQuery({ queryKey: dataKeys.explanations(topic), queryFn: () => loadExplanations(topic), staleTime: Infinity, gcTime: Infinity })
      .then(all => {
        setBusy(null);
        show(all[id]);
      }, () => {
        setBusy(null);
        show(undefined, true);
      });
  }, [client]);

  const value = useMemo(() => ({ open, busy }), [open, busy]);
  return (
    <ExplainContext.Provider value={value}>
      {children}
      <Modal visible={visible} onClose={() => setVisible(false)} title="Explanation" testID="expl-modal">
        {shown?.text ? <Markdown text={shown.text} imageSizes={sizesFor(sizes, shown.text)} /> : <Muted testID="expl-modal-msg">{shown?.failed ? 'Could not load the explanation. Check the connection, close this and tap Explanation again.' : 'No explanation.'}</Muted>}
      </Modal>
    </ExplainContext.Provider>
  );
}
