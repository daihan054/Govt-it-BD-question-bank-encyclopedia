import { Image as ExpoImage } from 'expo-image';
import type { StyleProp } from 'react-native';
import type { ImageStyle } from 'expo-image';

export default function ImageView({ uri, alt, style, fit = 'contain' }: {
  uri: string; alt?: string; style?: StyleProp<ImageStyle>; fit?: 'contain' | 'cover';
}) {
  return <ExpoImage source={{ uri }} accessibilityLabel={alt} contentFit={fit} transition={150} style={style} />;
}
