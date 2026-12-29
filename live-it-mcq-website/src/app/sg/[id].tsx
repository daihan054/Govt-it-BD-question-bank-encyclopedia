import { useLocalSearchParams } from 'expo-router';
import { SuggestionRoute } from '@/features/content/routes';

export default function Suggestion() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SuggestionRoute id={id} />;
}
