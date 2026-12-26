import { View } from 'react-native';
import { Heading, Muted, type TxtProps } from '@/components/Txt';

/* Inside Page's block div a bare Text is inline: these keep the old h1 and p.mut as blocks */
export function H1(props: TxtProps) {
  return <View><Heading {...props} /></View>;
}

export function P(props: TxtProps) {
  return <View><Muted {...props} /></View>;
}
