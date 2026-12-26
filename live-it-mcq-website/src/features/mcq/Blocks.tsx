import { View } from 'react-native';
import { Heading, Muted, type TxtProps } from '@/components/Txt';

/* Text is inline on react-native-web; inside Page's block div these keep the old h1 / p.mut lines. */
export function H1(props: TxtProps & { level?: 1 | 2 }) {
  return <View><Heading {...props} /></View>;
}

export function P(props: TxtProps) {
  return <View><Muted {...props} /></View>;
}
