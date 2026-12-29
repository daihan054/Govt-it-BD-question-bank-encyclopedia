import { useLocalSearchParams } from 'expo-router';
import { VivaDocRoute } from '@/features/content/routes';

export default function VivaDoc() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <VivaDocRoute id={id} />;
}
