import { useLocalSearchParams } from 'expo-router';
import { SuggestionScreen } from '@/features/content/screens';

export default function Suggestion() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <SuggestionScreen id={id} />;
}
