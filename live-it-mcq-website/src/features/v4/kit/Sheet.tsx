import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Modal } from '@/components/Modal';

/* a sheet (a bottom sheet under 600 px, a centred card above): the shared Modal, with v4 styles inside it (it renders in
   a portal, outside the .v4 shell) */
export function Sheet({ visible, onClose, title, children, testID = 'v4-sheet' }: {
  visible: boolean; onClose: () => void; title?: ReactNode; children?: ReactNode; testID?: string;
}) {
  return (
    <Modal visible={visible} onClose={onClose} title={title} testID={testID}>
      <View className="v4 gap-3">{children}</View>
    </Modal>
  );
}
