import { useLocalSearchParams } from 'expo-router';
import { VivaDocScreen } from '@/features/content/screens';

export default function VivaDoc() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <VivaDocScreen id={id} />;
}
