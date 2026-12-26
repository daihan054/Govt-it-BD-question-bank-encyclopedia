import { lazy, Suspense } from 'react';
import { Platform, Pressable, View, type DimensionValue } from 'react-native';
import { repoUrl } from '@/lib/assets';

const ImageView = lazy(() => import('./ImageView'));

export const resolveSrc = (src: string) => (/^\/?repo\//.test(src) ? repoUrl(src) : src);

export type ImageProps = {
  src: string;
  size?: [number, number];
  alt?: string;
  radius?: number;
  background?: string;
  maxWidth?: DimensionValue;
  onPress?: () => void;
  testID?: string;
};

export function Image({ src, size, alt = '', radius = 8, background = '#fff', maxWidth, onPress, testID = 'image' }: ImageProps) {
  const [w, h] = size ?? [16, 9];
  const box = { width: '100%' as const, maxWidth: maxWidth ?? (size ? w : undefined), aspectRatio: w / h, borderRadius: radius, backgroundColor: background };
  const img = (
    <View style={box} testID={testID}>
      <Suspense fallback={null}>
        <ImageView uri={resolveSrc(src)} alt={alt} style={{ width: '100%', height: '100%', borderRadius: radius }} />
      </Suspense>
    </View>
  );
  if (!onPress) return img;
  return <Pressable onPress={onPress} accessibilityLabel={alt} className="web:cursor-zoom-in">{img}</Pressable>;
}

export function LightboxImage({ src, alt = '' }: { src: string; alt?: string }) {
  const uri = resolveSrc(src);
  if (Platform.OS === 'web') {
    return <img src={uri} alt={alt} style={{ maxWidth: '94vw', maxHeight: '84vh', height: 'auto', borderRadius: 10, background: '#fff', display: 'block' }} />;
  }
  return (
    <Suspense fallback={null}>
      <ImageView uri={uri} alt={alt} style={{ width: '100%', aspectRatio: 1, borderRadius: 10, backgroundColor: '#fff' }} />
    </Suspense>
  );
}
