import { useRef } from 'react';
import { LightboxImage } from './Image';
import { Modal } from './Modal';

export default function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  const last = useRef(src);
  if (src) last.current = src;
  return (
    <Modal visible={!!src} variant="image" onClose={onClose}>
      {last.current ? <LightboxImage src={last.current} /> : null}
    </Modal>
  );
}
